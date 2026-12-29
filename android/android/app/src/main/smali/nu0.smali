.class public final Lnu0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lpr1;
.implements Lcr1;
.implements Llq1;
.implements Landroidx/activity/result/ActivityResultCallback;
.implements Ldn;
.implements Ltz0;
.implements Ljavax/inject/Provider;
.implements Luq1;


# static fields
.field public static final Y:Lnu0;

.field public static final Z:Lnu0;

.field public static final a0:Lf01;

.field public static final b0:Lrm3;


# instance fields
.field public final synthetic W:B

.field public X:Ljava/lang/Object;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lnu0;

    .line 2
    .line 3
    const-string v1, "NONE"

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, v1, v2}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 7
    .line 8
    .line 9
    sput-object v0, Lnu0;->Y:Lnu0;

    .line 10
    .line 11
    new-instance v0, Lnu0;

    .line 12
    .line 13
    const-string v1, "FULL"

    .line 14
    .line 15
    invoke-direct {v0, v1, v2}, Lnu0;-><init>(Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    sput-object v0, Lnu0;->Z:Lnu0;

    .line 19
    .line 20
    new-instance v0, Lf01;

    .line 21
    .line 22
    const/4 v1, 0x1

    .line 23
    invoke-direct {v0, v1}, Lf01;-><init>(B)V

    .line 24
    .line 25
    .line 26
    sput-object v0, Lnu0;->a0:Lf01;

    .line 27
    .line 28
    new-instance v0, Lrm3;

    .line 29
    .line 30
    invoke-direct {v0, v1}, Lrm3;-><init>(B)V

    .line 31
    .line 32
    .line 33
    sput-object v0, Lnu0;->b0:Lrm3;

    .line 34
    .line 35
    return-void
.end method

.method public constructor <init>(B)V
    .locals 7

    .line 1
    iput-byte p1, p0, Lnu0;->W:B

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    const-string v1, "getInstance"

    .line 5
    .line 6
    const/4 v2, 0x0

    .line 7
    const/4 v3, 0x1

    .line 8
    const/4 v4, 0x0

    .line 9
    sparse-switch p1, :sswitch_data_0

    .line 10
    .line 11
    .line 12
    new-instance p1, Lto1;

    .line 13
    .line 14
    sget-object v5, Lnu0;->a0:Lf01;

    .line 15
    .line 16
    sget-object v6, La72;->c:La72;

    .line 17
    .line 18
    :try_start_0
    const-string v6, "androidx.datastore.preferences.protobuf.DescriptorMessageInfoFactory"

    .line 19
    .line 20
    invoke-static {v6}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    move-result-object v6

    .line 24
    invoke-virtual {v6, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1, v2, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    check-cast v1, Lyr1;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 33
    .line 34
    move-object v5, v1

    .line 35
    :catch_0
    new-array v0, v0, [Lyr1;

    .line 36
    .line 37
    sget-object v1, Lf01;->b:Lf01;

    .line 38
    .line 39
    aput-object v1, v0, v4

    .line 40
    .line 41
    aput-object v5, v0, v3

    .line 42
    .line 43
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 44
    .line 45
    .line 46
    iput-object v0, p1, Lto1;->a:[Lyr1;

    .line 47
    .line 48
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 49
    .line 50
    .line 51
    sget-object v0, Lvf1;->a:Ljava/nio/charset/Charset;

    .line 52
    .line 53
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 54
    .line 55
    return-void

    .line 56
    :sswitch_0
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 57
    .line 58
    .line 59
    new-instance p1, Lmv2;

    .line 60
    .line 61
    invoke-direct {p1}, Lmv2;-><init>()V

    .line 62
    .line 63
    .line 64
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 65
    .line 66
    return-void

    .line 67
    :sswitch_1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 68
    .line 69
    .line 70
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 71
    .line 72
    const/high16 v0, 0x3f400000    # 0.75f

    .line 73
    .line 74
    invoke-direct {p1, v4, v0, v3}, Ljava/util/LinkedHashMap;-><init>(IFZ)V

    .line 75
    .line 76
    .line 77
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 78
    .line 79
    return-void

    .line 80
    :sswitch_2
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 81
    .line 82
    .line 83
    const-class p1, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;

    .line 84
    .line 85
    sget-object v0, Lte0;->a:Lf82;

    .line 86
    .line 87
    invoke-virtual {v0, p1}, Lf82;->b(Ljava/lang/Class;)Lb82;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    check-cast p1, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;

    .line 92
    .line 93
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 94
    .line 95
    return-void

    .line 96
    :sswitch_3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 97
    .line 98
    .line 99
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 100
    .line 101
    invoke-direct {p1, v4}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 102
    .line 103
    .line 104
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 105
    .line 106
    return-void

    .line 107
    :sswitch_4
    new-instance p1, Lco3;

    .line 108
    .line 109
    :try_start_1
    const-string v5, "com.google.protobuf.DescriptorMessageInfoFactory"

    .line 110
    .line 111
    invoke-static {v5}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 112
    .line 113
    .line 114
    move-result-object v5

    .line 115
    invoke-virtual {v5, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 116
    .line 117
    .line 118
    move-result-object v1

    .line 119
    invoke-virtual {v1, v2, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v1

    .line 123
    check-cast v1, Lno3;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 124
    .line 125
    goto :goto_0

    .line 126
    :catch_1
    sget-object v1, Lnu0;->b0:Lrm3;

    .line 127
    .line 128
    :goto_0
    new-array v0, v0, [Lno3;

    .line 129
    .line 130
    sget-object v2, Lrm3;->b:Lrm3;

    .line 131
    .line 132
    aput-object v2, v0, v4

    .line 133
    .line 134
    aput-object v1, v0, v3

    .line 135
    .line 136
    invoke-direct {p1, v0}, Lco3;-><init>([Lno3;)V

    .line 137
    .line 138
    .line 139
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 140
    .line 141
    .line 142
    sget-object v0, Lhn3;->a:Ljava/nio/charset/Charset;

    .line 143
    .line 144
    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    .line 145
    .line 146
    return-void

    .line 147
    :sswitch_data_0
    .sparse-switch
        0x2 -> :sswitch_4
        0x4 -> :sswitch_3
        0x10 -> :sswitch_2
        0x12 -> :sswitch_1
        0x1b -> :sswitch_0
    .end sparse-switch
.end method

.method public synthetic constructor <init>(BZ)V
    .locals 0

    .line 161
    iput-byte p1, p0, Lnu0;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public constructor <init>(ILandroid/graphics/Rect;Landroid/util/Size;)V
    .locals 1

    const/16 v0, 0x16

    iput-byte v0, p0, Lnu0;->W:B

    .line 156
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    if-eqz p2, :cond_0

    .line 157
    new-instance v0, Lkf;

    .line 158
    invoke-direct {v0, p1, p2, p3}, Lkf;-><init>(ILandroid/graphics/Rect;Landroid/util/Size;)V

    .line 159
    iput-object v0, p0, Lnu0;->X:Ljava/lang/Object;

    return-void

    .line 160
    :cond_0
    const-string p0, "Null cropRect"

    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    const/4 p0, 0x0

    throw p0
.end method

.method public constructor <init>(Landroid/view/View;)V
    .locals 2

    const/16 v0, 0x18

    iput-byte v0, p0, Lnu0;->W:B

    .line 149
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 150
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1e

    if-lt v0, v1, :cond_0

    .line 151
    new-instance v0, Lrn2;

    const/16 v1, 0x1c

    .line 152
    invoke-direct {v0, p1, v1}, Lcg2;-><init>(Ljava/lang/Object;B)V

    .line 153
    iput-object p1, v0, Lrn2;->f0:Landroid/view/View;

    .line 154
    iput-object v0, p0, Lnu0;->X:Ljava/lang/Object;

    goto :goto_0

    .line 155
    :cond_0
    new-instance v0, Lcg2;

    const/16 v1, 0x1c

    invoke-direct {v0, p1, v1}, Lcg2;-><init>(Ljava/lang/Object;B)V

    iput-object v0, p0, Lnu0;->X:Ljava/lang/Object;

    :goto_0
    return-void
.end method

.method public constructor <init>(Lir0;)V
    .locals 1

    const/16 v0, 0x13

    iput-byte v0, p0, Lnu0;->W:B

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 148
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 147
    iput-byte p2, p0, Lnu0;->W:B

    iput-object p1, p0, Lnu0;->X:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method

.method public static g(Lq21;Ljava/util/List;)Lyq0;
    .locals 10

    .line 1
    const/4 v0, 0x1

    .line 2
    const/4 v1, 0x0

    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    if-nez v2, :cond_2

    .line 10
    .line 11
    :cond_0
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    :cond_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    if-eqz v3, :cond_2

    .line 20
    .line 21
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    check-cast v3, Lk23;

    .line 26
    .line 27
    instance-of v3, v3, Lac1;

    .line 28
    .line 29
    if-eqz v3, :cond_1

    .line 30
    .line 31
    move v2, v0

    .line 32
    goto :goto_0

    .line 33
    :cond_2
    move v2, v1

    .line 34
    :goto_0
    if-eqz p1, :cond_3

    .line 35
    .line 36
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    if-nez v3, :cond_6

    .line 41
    .line 42
    :cond_3
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object v3

    .line 46
    :cond_4
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v4

    .line 50
    if-eqz v4, :cond_6

    .line 51
    .line 52
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    check-cast v4, Lk23;

    .line 57
    .line 58
    instance-of v5, v4, Ls42;

    .line 59
    .line 60
    if-nez v5, :cond_5

    .line 61
    .line 62
    invoke-static {v4}, Lgz3;->d(Lk23;)Z

    .line 63
    .line 64
    .line 65
    move-result v4

    .line 66
    if-eqz v4, :cond_4

    .line 67
    .line 68
    :cond_5
    move v3, v0

    .line 69
    goto :goto_1

    .line 70
    :cond_6
    move v3, v1

    .line 71
    :goto_1
    if-eqz p1, :cond_7

    .line 72
    .line 73
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    if-nez v4, :cond_a

    .line 78
    .line 79
    :cond_7
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 80
    .line 81
    .line 82
    move-result-object v4

    .line 83
    :cond_8
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 84
    .line 85
    .line 86
    move-result v5

    .line 87
    if-eqz v5, :cond_a

    .line 88
    .line 89
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 90
    .line 91
    .line 92
    move-result-object v5

    .line 93
    check-cast v5, Lk23;

    .line 94
    .line 95
    instance-of v6, v5, Ls42;

    .line 96
    .line 97
    if-nez v6, :cond_9

    .line 98
    .line 99
    instance-of v6, v5, Ljb1;

    .line 100
    .line 101
    if-nez v6, :cond_9

    .line 102
    .line 103
    invoke-static {v5}, Lgz3;->d(Lk23;)Z

    .line 104
    .line 105
    .line 106
    move-result v5

    .line 107
    if-eqz v5, :cond_8

    .line 108
    .line 109
    :cond_9
    move v4, v0

    .line 110
    goto :goto_2

    .line 111
    :cond_a
    move v4, v1

    .line 112
    :goto_2
    if-eqz p1, :cond_b

    .line 113
    .line 114
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 115
    .line 116
    .line 117
    move-result v5

    .line 118
    if-nez v5, :cond_d

    .line 119
    .line 120
    :cond_b
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 121
    .line 122
    .line 123
    move-result-object p1

    .line 124
    :cond_c
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 125
    .line 126
    .line 127
    move-result v5

    .line 128
    if-eqz v5, :cond_d

    .line 129
    .line 130
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v5

    .line 134
    check-cast v5, Lk23;

    .line 135
    .line 136
    invoke-static {v5}, Lgz3;->d(Lk23;)Z

    .line 137
    .line 138
    .line 139
    move-result v5

    .line 140
    if-eqz v5, :cond_c

    .line 141
    .line 142
    move v1, v0

    .line 143
    :cond_d
    invoke-virtual {p0}, Lq21;->a()Lar0;

    .line 144
    .line 145
    .line 146
    move-result-object p1

    .line 147
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    sget-object v5, Lz33;->Y:Lz33;

    .line 152
    .line 153
    sget-object v6, Lz33;->b0:Lz33;

    .line 154
    .line 155
    const-string v7, " or "

    .line 156
    .line 157
    const/4 v8, 0x0

    .line 158
    if-eqz p1, :cond_13

    .line 159
    .line 160
    sget-object v3, Lz33;->a0:Lz33;

    .line 161
    .line 162
    if-eq p1, v0, :cond_12

    .line 163
    .line 164
    const/4 v0, 0x3

    .line 165
    const/4 v9, 0x2

    .line 166
    if-eq p1, v9, :cond_10

    .line 167
    .line 168
    if-eq p1, v0, :cond_f

    .line 169
    .line 170
    const/4 v0, 0x4

    .line 171
    if-ne p1, v0, :cond_e

    .line 172
    .line 173
    invoke-virtual {v6}, Lz33;->toString()Ljava/lang/String;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    if-nez v1, :cond_14

    .line 178
    .line 179
    goto/16 :goto_3

    .line 180
    .line 181
    :cond_e
    invoke-static {}, Lw41;->a()V

    .line 182
    .line 183
    .line 184
    return-object v8

    .line 185
    :cond_f
    sget-object p1, Lz33;->Z:Lz33;

    .line 186
    .line 187
    invoke-virtual {p1}, Lz33;->toString()Ljava/lang/String;

    .line 188
    .line 189
    .line 190
    move-result-object p1

    .line 191
    if-nez v2, :cond_14

    .line 192
    .line 193
    goto :goto_3

    .line 194
    :cond_10
    move-object p1, p0

    .line 195
    check-cast p1, Lf63;

    .line 196
    .line 197
    iget-object p1, p1, Lf63;->a:Le63;

    .line 198
    .line 199
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 200
    .line 201
    .line 202
    move-result p1

    .line 203
    if-eq p1, v9, :cond_11

    .line 204
    .line 205
    if-ne p1, v0, :cond_14

    .line 206
    .line 207
    new-instance p1, Ljava/lang/StringBuilder;

    .line 208
    .line 209
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 210
    .line 211
    .line 212
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 213
    .line 214
    .line 215
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 216
    .line 217
    .line 218
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 219
    .line 220
    .line 221
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 222
    .line 223
    .line 224
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 225
    .line 226
    .line 227
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 228
    .line 229
    .line 230
    move-result-object p1

    .line 231
    if-nez v4, :cond_14

    .line 232
    .line 233
    goto :goto_3

    .line 234
    :cond_11
    invoke-virtual {v6}, Lz33;->toString()Ljava/lang/String;

    .line 235
    .line 236
    .line 237
    move-result-object p1

    .line 238
    if-nez v1, :cond_14

    .line 239
    .line 240
    goto :goto_3

    .line 241
    :cond_12
    new-instance p1, Ljava/lang/StringBuilder;

    .line 242
    .line 243
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 244
    .line 245
    .line 246
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 247
    .line 248
    .line 249
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 250
    .line 251
    .line 252
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 253
    .line 254
    .line 255
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 256
    .line 257
    .line 258
    invoke-virtual {p1, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 259
    .line 260
    .line 261
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 262
    .line 263
    .line 264
    move-result-object p1

    .line 265
    if-nez v4, :cond_14

    .line 266
    .line 267
    goto :goto_3

    .line 268
    :cond_13
    new-instance p1, Ljava/lang/StringBuilder;

    .line 269
    .line 270
    invoke-direct {p1}, Ljava/lang/StringBuilder;-><init>()V

    .line 271
    .line 272
    .line 273
    invoke-virtual {p1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 274
    .line 275
    .line 276
    invoke-virtual {p1, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 277
    .line 278
    .line 279
    invoke-virtual {p1, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 280
    .line 281
    .line 282
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 283
    .line 284
    .line 285
    move-result-object p1

    .line 286
    if-eqz v3, :cond_15

    .line 287
    .line 288
    :cond_14
    move-object p1, v8

    .line 289
    :cond_15
    :goto_3
    if-eqz p1, :cond_16

    .line 290
    .line 291
    new-instance v0, Lyq0;

    .line 292
    .line 293
    invoke-direct {v0, p1, p0}, Lyq0;-><init>(Ljava/lang/String;Lq21;)V

    .line 294
    .line 295
    .line 296
    return-object v0

    .line 297
    :cond_16
    return-object v8
.end method

.method public static k(Ljava/lang/StringBuilder;[CC)V
    .locals 6

    .line 1
    const/4 v0, 0x0

    .line 2
    move v1, v0

    .line 3
    :goto_0
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->length()I

    .line 4
    .line 5
    .line 6
    move-result v2

    .line 7
    if-ge v1, v2, :cond_2

    .line 8
    .line 9
    array-length v2, p1

    .line 10
    move v3, v0

    .line 11
    :goto_1
    if-ge v3, v2, :cond_1

    .line 12
    .line 13
    aget-char v4, p1, v3

    .line 14
    .line 15
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->charAt(I)C

    .line 16
    .line 17
    .line 18
    move-result v5

    .line 19
    if-ne v5, v4, :cond_0

    .line 20
    .line 21
    invoke-virtual {p0, v1, p2}, Ljava/lang/StringBuilder;->setCharAt(IC)V

    .line 22
    .line 23
    .line 24
    goto :goto_2

    .line 25
    :cond_0
    add-int/lit8 v3, v3, 0x1

    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_1
    :goto_2
    add-int/lit8 v1, v1, 0x1

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_2
    return-void
.end method

.method public static o(Lfa1;)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    if-eq v0, v1, :cond_1

    .line 9
    .line 10
    const/4 v1, 0x2

    .line 11
    if-eq v0, v1, :cond_1

    .line 12
    .line 13
    const/4 v1, 0x3

    .line 14
    if-ne v0, v1, :cond_0

    .line 15
    .line 16
    return v1

    .line 17
    :cond_0
    new-instance v0, Ljr;

    .line 18
    .line 19
    invoke-virtual {p0}, Lfa1;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    const-string v1, "Invalid DateStyle: "

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const/4 v1, 0x5

    .line 30
    invoke-direct {v0, p0, v1}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 31
    .line 32
    .line 33
    throw v0

    .line 34
    :cond_1
    return v1

    .line 35
    :cond_2
    const/4 p0, 0x0

    .line 36
    return p0
.end method

.method public static q(Loa1;)I
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_2

    .line 6
    .line 7
    const/4 v1, 0x1

    .line 8
    if-eq v0, v1, :cond_1

    .line 9
    .line 10
    const/4 v1, 0x2

    .line 11
    if-eq v0, v1, :cond_1

    .line 12
    .line 13
    const/4 v1, 0x3

    .line 14
    if-ne v0, v1, :cond_0

    .line 15
    .line 16
    return v1

    .line 17
    :cond_0
    new-instance v0, Ljr;

    .line 18
    .line 19
    invoke-virtual {p0}, Loa1;->toString()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    const-string v1, "Invalid DateStyle: "

    .line 24
    .line 25
    invoke-virtual {v1, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    const/4 v1, 0x5

    .line 30
    invoke-direct {v0, p0, v1}, Ljr;-><init>(Ljava/lang/String;B)V

    .line 31
    .line 32
    .line 33
    throw v0

    .line 34
    :cond_1
    return v1

    .line 35
    :cond_2
    const/4 p0, 0x0

    .line 36
    return p0
.end method


# virtual methods
.method public final A(Ljava/lang/Throwable;)V
    .locals 6

    .line 1
    iget-byte p1, p0, Lnu0;->W:B

    .line 2
    .line 3
    packed-switch p1, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    const-string p1, "Recorder"

    .line 7
    .line 8
    const-string v0, "An error occurred while attempting to release audio source: 0x%x"

    .line 9
    .line 10
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 11
    .line 12
    check-cast p0, Lqc;

    .line 13
    .line 14
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-static {v0, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :pswitch_0
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast p0, Lcl1;

    .line 37
    .line 38
    new-instance p1, Ljw0;

    .line 39
    .line 40
    const/4 v0, 0x4

    .line 41
    invoke-direct {p1, p0, v0}, Ljw0;-><init>(Ljava/lang/Object;B)V

    .line 42
    .line 43
    .line 44
    invoke-static {}, Lny3;->b()Z

    .line 45
    .line 46
    .line 47
    move-result v1

    .line 48
    const/4 v2, 0x1

    .line 49
    if-eqz v1, :cond_0

    .line 50
    .line 51
    invoke-virtual {p1}, Ljw0;->run()V

    .line 52
    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_0
    new-instance v1, Ljava/util/concurrent/CountDownLatch;

    .line 56
    .line 57
    invoke-direct {v1, v2}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 58
    .line 59
    .line 60
    new-instance v3, Landroid/os/Handler;

    .line 61
    .line 62
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 63
    .line 64
    .line 65
    move-result-object v4

    .line 66
    invoke-direct {v3, v4}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 67
    .line 68
    .line 69
    new-instance v4, Lsu2;

    .line 70
    .line 71
    const/16 v5, 0xa

    .line 72
    .line 73
    invoke-direct {v4, p1, v1, v5}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v3, v4}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 77
    .line 78
    .line 79
    move-result p1

    .line 80
    const-string v3, "Unable to post to main thread"

    .line 81
    .line 82
    invoke-static {v3, p1}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 83
    .line 84
    .line 85
    :try_start_0
    sget-object p1, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 86
    .line 87
    const-wide/16 v3, 0x7530

    .line 88
    .line 89
    invoke-virtual {v1, v3, v4, p1}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 90
    .line 91
    .line 92
    move-result p1
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 93
    if-eqz p1, :cond_6

    .line 94
    .line 95
    :goto_0
    invoke-virtual {p0}, Lcl1;->l()Z

    .line 96
    .line 97
    .line 98
    move-result p1

    .line 99
    if-eqz p1, :cond_5

    .line 100
    .line 101
    iget-object p1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 102
    .line 103
    check-cast p1, Lsw;

    .line 104
    .line 105
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    iget-object p1, p1, Lsw;->n:Lqu;

    .line 109
    .line 110
    iget-object p1, p1, Lqu;->n:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 111
    .line 112
    new-instance v1, Lj;

    .line 113
    .line 114
    invoke-direct {v1, p0, v0}, Lj;-><init>(Ljava/lang/Object;B)V

    .line 115
    .line 116
    .line 117
    invoke-static {p1, v1}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 118
    .line 119
    .line 120
    iget-object p1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 121
    .line 122
    check-cast p1, Lsw;

    .line 123
    .line 124
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 125
    .line 126
    .line 127
    iget-object v0, p1, Lsw;->b:Ljava/lang/Object;

    .line 128
    .line 129
    monitor-enter v0

    .line 130
    :try_start_1
    iget-object v1, p1, Lsw;->e:Landroid/os/Handler;

    .line 131
    .line 132
    const-string v3, "retry_token"

    .line 133
    .line 134
    invoke-virtual {v1, v3}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 135
    .line 136
    .line 137
    iget v1, p1, Lsw;->p:I

    .line 138
    .line 139
    invoke-static {v1}, Lc70;->w(I)I

    .line 140
    .line 141
    .line 142
    move-result v1

    .line 143
    const/4 v3, 0x5

    .line 144
    if-eqz v1, :cond_4

    .line 145
    .line 146
    if-eq v1, v2, :cond_3

    .line 147
    .line 148
    const/4 v2, 0x2

    .line 149
    if-eq v1, v2, :cond_1

    .line 150
    .line 151
    const/4 v4, 0x3

    .line 152
    if-ne v1, v4, :cond_2

    .line 153
    .line 154
    :cond_1
    iput v3, p1, Lsw;->p:I

    .line 155
    .line 156
    iget-object v1, p1, Lsw;->r:Ljava/lang/Integer;

    .line 157
    .line 158
    invoke-static {v1}, Lsw;->a(Ljava/lang/Integer;)V

    .line 159
    .line 160
    .line 161
    new-instance v1, Lb70;

    .line 162
    .line 163
    invoke-direct {v1, p1, v2}, Lb70;-><init>(Ljava/lang/Object;B)V

    .line 164
    .line 165
    .line 166
    invoke-static {v1}, Lkw3;->a(Ldn;)Lfn;

    .line 167
    .line 168
    .line 169
    move-result-object v1

    .line 170
    iput-object v1, p1, Lsw;->q:Lom1;

    .line 171
    .line 172
    :cond_2
    iget-object p1, p1, Lsw;->q:Lom1;

    .line 173
    .line 174
    monitor-exit v0

    .line 175
    goto :goto_2

    .line 176
    :cond_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 177
    .line 178
    const-string p1, "CameraX could not be shutdown when it is initializing."

    .line 179
    .line 180
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 181
    .line 182
    .line 183
    throw p0

    .line 184
    :cond_4
    iput v3, p1, Lsw;->p:I

    .line 185
    .line 186
    sget-object p1, Lud1;->Y:Lud1;

    .line 187
    .line 188
    monitor-exit v0

    .line 189
    goto :goto_2

    .line 190
    :goto_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 191
    throw p0

    .line 192
    :catchall_0
    move-exception p0

    .line 193
    goto :goto_1

    .line 194
    :cond_5
    sget-object p1, Lud1;->Y:Lud1;

    .line 195
    .line 196
    :goto_2
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 197
    .line 198
    .line 199
    iget-object v0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 200
    .line 201
    monitor-enter v0

    .line 202
    const/4 v1, 0x0

    .line 203
    :try_start_2
    iput-object v1, p0, Lcl1;->X:Ljava/lang/Object;

    .line 204
    .line 205
    iput-object p1, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 206
    .line 207
    iget-object p1, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 208
    .line 209
    check-cast p1, Ljava/util/HashMap;

    .line 210
    .line 211
    invoke-virtual {p1}, Ljava/util/HashMap;->clear()V

    .line 212
    .line 213
    .line 214
    iget-object p1, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 215
    .line 216
    check-cast p1, Ljava/util/HashSet;

    .line 217
    .line 218
    invoke-virtual {p1}, Ljava/util/HashSet;->clear()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 219
    .line 220
    .line 221
    monitor-exit v0

    .line 222
    invoke-virtual {p0, v1, v1}, Lcl1;->k(Lsw;Landroid/content/Context;)V

    .line 223
    .line 224
    .line 225
    return-void

    .line 226
    :catchall_1
    move-exception p0

    .line 227
    monitor-exit v0

    .line 228
    throw p0

    .line 229
    :cond_6
    :try_start_3
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 230
    .line 231
    const-string p1, "Timeout to wait main thread execution"

    .line 232
    .line 233
    invoke-direct {p0, p1}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;)V

    .line 234
    .line 235
    .line 236
    throw p0
    :try_end_3
    .catch Ljava/lang/InterruptedException; {:try_start_3 .. :try_end_3} :catch_0

    .line 237
    :catch_0
    move-exception p0

    .line 238
    new-instance p1, Lqh;

    .line 239
    .line 240
    invoke-direct {p1, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/Throwable;)V

    .line 241
    .line 242
    .line 243
    throw p1

    .line 244
    nop

    .line 245
    :pswitch_data_0
    .packed-switch 0x11
        :pswitch_0
    .end packed-switch
.end method

.method public final C(Lwq1;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroidx/appcompat/widget/Toolbar;

    .line 4
    .line 5
    iget-object v0, p0, Landroidx/appcompat/widget/Toolbar;->W:Landroidx/appcompat/widget/ActionMenuView;

    .line 6
    .line 7
    iget-object v0, v0, Landroidx/appcompat/widget/ActionMenuView;->s0:Lh2;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    invoke-virtual {v0}, Lh2;->k()Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-nez v0, :cond_1

    .line 16
    .line 17
    :cond_0
    iget-object v0, p0, Landroidx/appcompat/widget/Toolbar;->F0:Lbr1;

    .line 18
    .line 19
    iget-object v0, v0, Lbr1;->b:Ljava/util/concurrent/CopyOnWriteArrayList;

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/util/concurrent/CopyOnWriteArrayList;->iterator()Ljava/util/Iterator;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    if-eqz v1, :cond_1

    .line 30
    .line 31
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v1, Lrr1;

    .line 36
    .line 37
    check-cast v1, Lkw0;

    .line 38
    .line 39
    iget-object v1, v1, Lkw0;->a:Landroidx/fragment/app/x;

    .line 40
    .line 41
    invoke-virtual {v1, p1}, Landroidx/fragment/app/x;->t(Landroid/view/Menu;)Z

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_1
    iget-object p0, p0, Landroidx/appcompat/widget/Toolbar;->N0:Lby2;

    .line 46
    .line 47
    if-eqz p0, :cond_2

    .line 48
    .line 49
    invoke-virtual {p0, p1}, Lby2;->C(Lwq1;)V

    .line 50
    .line 51
    .line 52
    :cond_2
    return-void
.end method

.method public final a(Lwq1;Z)V
    .locals 0

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lj8;

    .line 4
    .line 5
    invoke-virtual {p0, p1}, Lj8;->s(Lwq1;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final b(Lwq1;Ldr1;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lnz;

    .line 4
    .line 5
    iget-object p0, p0, Lnz;->b0:Landroid/os/Handler;

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final c(Ljava/lang/Object;)V
    .locals 6

    .line 1
    check-cast p1, Ljava/util/Map;

    .line 2
    .line 3
    iget-object v0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Landroidx/fragment/app/x;

    .line 6
    .line 7
    invoke-interface {p1}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    const/4 v2, 0x0

    .line 12
    new-array v3, v2, [Ljava/lang/String;

    .line 13
    .line 14
    invoke-interface {v1, v3}, Ljava/util/Set;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    check-cast v1, [Ljava/lang/String;

    .line 19
    .line 20
    new-instance v3, Ljava/util/ArrayList;

    .line 21
    .line 22
    invoke-interface {p1}, Ljava/util/Map;->values()Ljava/util/Collection;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    invoke-direct {v3, p1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 30
    .line 31
    .line 32
    move-result p1

    .line 33
    new-array p1, p1, [I

    .line 34
    .line 35
    move v4, v2

    .line 36
    :goto_0
    invoke-virtual {v3}, Ljava/util/ArrayList;->size()I

    .line 37
    .line 38
    .line 39
    move-result v5

    .line 40
    if-ge v4, v5, :cond_1

    .line 41
    .line 42
    invoke-virtual {v3, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object v5

    .line 46
    check-cast v5, Ljava/lang/Boolean;

    .line 47
    .line 48
    invoke-virtual {v5}, Ljava/lang/Boolean;->booleanValue()Z

    .line 49
    .line 50
    .line 51
    move-result v5

    .line 52
    if-eqz v5, :cond_0

    .line 53
    .line 54
    move v5, v2

    .line 55
    goto :goto_1

    .line 56
    :cond_0
    const/4 v5, -0x1

    .line 57
    :goto_1
    aput v5, p1, v4

    .line 58
    .line 59
    add-int/lit8 v4, v4, 0x1

    .line 60
    .line 61
    goto :goto_0

    .line 62
    :cond_1
    iget-object v2, v0, Landroidx/fragment/app/x;->F:Ljava/util/ArrayDeque;

    .line 63
    .line 64
    invoke-virtual {v2}, Ljava/util/ArrayDeque;->pollFirst()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v2

    .line 68
    check-cast v2, Lnw0;

    .line 69
    .line 70
    const-string v3, "FragmentManager"

    .line 71
    .line 72
    if-nez v2, :cond_2

    .line 73
    .line 74
    new-instance p1, Ljava/lang/StringBuilder;

    .line 75
    .line 76
    const-string v0, "No permissions were requested for "

    .line 77
    .line 78
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 82
    .line 83
    .line 84
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    invoke-static {v3, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 89
    .line 90
    .line 91
    return-void

    .line 92
    :cond_2
    iget-object p0, v2, Lnw0;->W:Ljava/lang/String;

    .line 93
    .line 94
    iget v2, v2, Lnw0;->X:I

    .line 95
    .line 96
    iget-object v0, v0, Landroidx/fragment/app/x;->c:Landroidx/fragment/app/b0;

    .line 97
    .line 98
    invoke-virtual {v0, p0}, Landroidx/fragment/app/b0;->c(Ljava/lang/String;)Landroidx/fragment/app/Fragment;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    if-nez v0, :cond_3

    .line 103
    .line 104
    const-string p1, "Permission request result delivered for unknown Fragment "

    .line 105
    .line 106
    invoke-static {p1, p0, v3}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :cond_3
    invoke-virtual {v0, v2, v1, p1}, Landroidx/fragment/app/Fragment;->onRequestPermissionsResult(I[Ljava/lang/String;[I)V

    .line 111
    .line 112
    .line 113
    return-void
.end method

.method public final d(Ljava/lang/Object;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lnu0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    check-cast p1, Ljava/lang/Void;

    .line 7
    .line 8
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p0, Lqc;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result p0

    .line 16
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    const-string p1, "Released audio source successfully: 0x%x"

    .line 25
    .line 26
    invoke-static {p1, p0}, Ljava/lang/String;->format(Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    const-string p1, "Recorder"

    .line 31
    .line 32
    invoke-static {p1, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :pswitch_0
    check-cast p1, Ljava/lang/Void;

    .line 37
    .line 38
    return-void

    .line 39
    :pswitch_data_0
    .packed-switch 0x11
        :pswitch_0
    .end packed-switch
.end method

.method public final e()J
    .locals 2

    .line 1
    :try_start_0
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lir0;

    .line 4
    .line 5
    iget-object p0, p0, Lir0;->b:Loe;

    .line 6
    .line 7
    iget-object p0, p0, Loe;->c:Ljava/io/File;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/io/File;->getParentFile()Ljava/io/File;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    new-instance v0, Landroid/os/StatFs;

    .line 24
    .line 25
    invoke-direct {v0, p0}, Landroid/os/StatFs;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v0}, Landroid/os/StatFs;->getAvailableBytes()J

    .line 29
    .line 30
    .line 31
    move-result-wide v0
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 32
    return-wide v0

    .line 33
    :catch_0
    move-exception p0

    .line 34
    const-string v0, "OutputStorageImpl"

    .line 35
    .line 36
    const-string v1, "Fail to access the available bytes."

    .line 37
    .line 38
    invoke-static {v0, v1, p0}, Lzi3;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 39
    .line 40
    .line 41
    const-wide v0, 0x7fffffffffffffffL

    .line 42
    .line 43
    .line 44
    .line 45
    .line 46
    return-wide v0
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 1

    .line 1
    iget-byte v0, p0, Lnu0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0, p1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lkf;->equals(Ljava/lang/Object;)Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x16
        :pswitch_0
    .end packed-switch
.end method

.method public final f(Lmk2;Ljava/util/ArrayList;ILjava/util/List;)Lzq0;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/util/ArrayList;->size()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-lt p3, v0, :cond_7

    .line 6
    .line 7
    iget-object p2, p1, Lmk2;->c:Ljava/util/Set;

    .line 8
    .line 9
    invoke-static {p2, p4}, Lwk2;->i(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/LinkedHashSet;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    iget-object p3, p1, Lmk2;->j:Ljava/util/List;

    .line 14
    .line 15
    new-instance p4, Ljava/lang/StringBuilder;

    .line 16
    .line 17
    const-string v0, "getFeatureListResolvedByPriority: features = "

    .line 18
    .line 19
    invoke-direct {p4, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p4, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 23
    .line 24
    .line 25
    const-string v0, ", useCases = "

    .line 26
    .line 27
    invoke-virtual {p4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 28
    .line 29
    .line 30
    invoke-virtual {p4, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    invoke-virtual {p4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object p3

    .line 37
    const-string p4, "DefaultFeatureGroupResolver"

    .line 38
    .line 39
    invoke-static {p4, p3}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    new-instance p3, Ljava/util/ArrayList;

    .line 43
    .line 44
    const/16 p4, 0xa

    .line 45
    .line 46
    invoke-static {p2, p4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 47
    .line 48
    .line 49
    move-result p4

    .line 50
    invoke-direct {p3, p4}, Ljava/util/ArrayList;-><init>(I)V

    .line 51
    .line 52
    .line 53
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 54
    .line 55
    .line 56
    move-result-object p4

    .line 57
    :goto_0
    invoke-interface {p4}, Ljava/util/Iterator;->hasNext()Z

    .line 58
    .line 59
    .line 60
    move-result v0

    .line 61
    if-eqz v0, :cond_0

    .line 62
    .line 63
    invoke-interface {p4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v0

    .line 67
    check-cast v0, Lq21;

    .line 68
    .line 69
    invoke-virtual {v0}, Lq21;->a()Lar0;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    invoke-virtual {p3, v0}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_0
    invoke-static {p3}, Lp20;->Z(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 78
    .line 79
    .line 80
    move-result-object p3

    .line 81
    invoke-static {p3}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 82
    .line 83
    .line 84
    move-result-object p3

    .line 85
    invoke-interface {p3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object p3

    .line 89
    :cond_1
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result p4

    .line 93
    if-eqz p4, :cond_4

    .line 94
    .line 95
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object p4

    .line 99
    check-cast p4, Lar0;

    .line 100
    .line 101
    new-instance v0, Ljava/util/ArrayList;

    .line 102
    .line 103
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 104
    .line 105
    .line 106
    invoke-interface {p2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 107
    .line 108
    .line 109
    move-result-object v1

    .line 110
    :cond_2
    :goto_1
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 111
    .line 112
    .line 113
    move-result v2

    .line 114
    if-eqz v2, :cond_3

    .line 115
    .line 116
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 117
    .line 118
    .line 119
    move-result-object v2

    .line 120
    move-object v3, v2

    .line 121
    check-cast v3, Lq21;

    .line 122
    .line 123
    invoke-virtual {v3}, Lq21;->a()Lar0;

    .line 124
    .line 125
    .line 126
    move-result-object v3

    .line 127
    if-ne v3, p4, :cond_2

    .line 128
    .line 129
    invoke-virtual {v0, v2}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 130
    .line 131
    .line 132
    goto :goto_1

    .line 133
    :cond_3
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 134
    .line 135
    .line 136
    move-result p4

    .line 137
    const/4 v0, 0x1

    .line 138
    if-le p4, v0, :cond_1

    .line 139
    .line 140
    goto :goto_3

    .line 141
    :cond_4
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 142
    .line 143
    check-cast p0, Ldt;

    .line 144
    .line 145
    new-instance p3, Leo2;

    .line 146
    .line 147
    const/4 p4, 0x2

    .line 148
    invoke-direct {p3, p2, p4}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 149
    .line 150
    .line 151
    invoke-interface {p2}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 152
    .line 153
    .line 154
    move-result-object v0

    .line 155
    :cond_5
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 156
    .line 157
    .line 158
    move-result v1

    .line 159
    const-string v2, "CameraInfoInternal"

    .line 160
    .line 161
    if-eqz v1, :cond_6

    .line 162
    .line 163
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object v1

    .line 167
    check-cast v1, Lq21;

    .line 168
    .line 169
    invoke-virtual {v1, p0, p1}, Lq21;->b(Ldt;Lmk2;)Z

    .line 170
    .line 171
    .line 172
    move-result v3

    .line 173
    if-nez v3, :cond_5

    .line 174
    .line 175
    new-instance p0, Ljava/lang/StringBuilder;

    .line 176
    .line 177
    invoke-direct {p0}, Ljava/lang/StringBuilder;-><init>()V

    .line 178
    .line 179
    .line 180
    invoke-virtual {p0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 181
    .line 182
    .line 183
    const-string p1, " is not supported."

    .line 184
    .line 185
    invoke-virtual {p0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 186
    .line 187
    .line 188
    invoke-virtual {p0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 189
    .line 190
    .line 191
    move-result-object p0

    .line 192
    invoke-static {v2, p0}, Lzi3;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 193
    .line 194
    .line 195
    goto :goto_3

    .line 196
    :cond_6
    const/4 v0, 0x0

    .line 197
    :try_start_0
    invoke-static {p0, p1, v0, p3}, Lfz3;->b(Ldt;Lmk2;ZLeo2;)Ltm;
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Lfw; {:try_start_0 .. :try_end_0} :catch_0

    .line 198
    .line 199
    .line 200
    new-instance p0, Lvq0;

    .line 201
    .line 202
    new-instance p1, Leo2;

    .line 203
    .line 204
    invoke-direct {p1, p2, p4}, Leo2;-><init>(Ljava/lang/Object;B)V

    .line 205
    .line 206
    .line 207
    invoke-direct {p0, p1}, Lvq0;-><init>(Leo2;)V

    .line 208
    .line 209
    .line 210
    return-object p0

    .line 211
    :catch_0
    move-exception p0

    .line 212
    goto :goto_2

    .line 213
    :catch_1
    move-exception p0

    .line 214
    :goto_2
    const-string p1, "CameraInfoInternal.isResolvedFeatureGroupSupported failed"

    .line 215
    .line 216
    invoke-static {v2, p1, p0}, Lzi3;->b(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Exception;)V

    .line 217
    .line 218
    .line 219
    :goto_3
    sget-object p0, Lwq0;->a:Lwq0;

    .line 220
    .line 221
    return-object p0

    .line 222
    :cond_7
    add-int/lit8 v0, p3, 0x1

    .line 223
    .line 224
    invoke-virtual {p2, p3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 225
    .line 226
    .line 227
    move-result-object p3

    .line 228
    invoke-static {p3, p4}, Lp20;->J(Ljava/lang/Object;Ljava/util/Collection;)Ljava/util/ArrayList;

    .line 229
    .line 230
    .line 231
    move-result-object p3

    .line 232
    invoke-virtual {p0, p1, p2, v0, p3}, Lnu0;->f(Lmk2;Ljava/util/ArrayList;ILjava/util/List;)Lzq0;

    .line 233
    .line 234
    .line 235
    move-result-object p3

    .line 236
    instance-of v1, p3, Lvq0;

    .line 237
    .line 238
    if-eqz v1, :cond_8

    .line 239
    .line 240
    return-object p3

    .line 241
    :cond_8
    invoke-virtual {p0, p1, p2, v0, p4}, Lnu0;->f(Lmk2;Ljava/util/ArrayList;ILjava/util/List;)Lzq0;

    .line 242
    .line 243
    .line 244
    move-result-object p0

    .line 245
    return-object p0
.end method

.method public final get()Ljava/lang/Object;
    .locals 4

    .line 1
    new-instance v0, Liw1;

    .line 2
    .line 3
    const/16 v1, 0x17

    .line 4
    .line 5
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    new-instance v1, La24;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 14
    .line 15
    check-cast p0, Lcg2;

    .line 16
    .line 17
    invoke-virtual {p0}, Lcg2;->get()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    new-instance v2, Lah2;

    .line 22
    .line 23
    check-cast p0, Lki2;

    .line 24
    .line 25
    sget-object v3, Lme;->f:Lme;

    .line 26
    .line 27
    invoke-direct {v2, v0, v1, v3, p0}, Lah2;-><init>(Lp10;Lp10;Lme;Lki2;)V

    .line 28
    .line 29
    .line 30
    return-object v2
.end method

.method public final h([B)I
    .locals 6

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;

    .line 4
    .line 5
    if-eqz p0, :cond_7

    .line 6
    .line 7
    const-string p0, "Samsung"

    .line 8
    .line 9
    sget-object v0, Landroid/os/Build;->BRAND:Ljava/lang/String;

    .line 10
    .line 11
    invoke-virtual {p0, v0}, Ljava/lang/String;->equalsIgnoreCase(Ljava/lang/String;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    sget-object p0, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;->a:Ljava/util/HashSet;

    .line 18
    .line 19
    sget-object v0, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 20
    .line 21
    sget-object v1, Ljava/util/Locale;->US:Ljava/util/Locale;

    .line 22
    .line 23
    invoke-virtual {v0, v1}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    invoke-virtual {p0, v0}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result p0

    .line 31
    if-nez p0, :cond_1

    .line 32
    .line 33
    :cond_0
    invoke-static {}, Landroidx/camera/core/internal/compat/quirk/LargeJpegImageQuirk;->e()Z

    .line 34
    .line 35
    .line 36
    move-result p0

    .line 37
    if-nez p0, :cond_1

    .line 38
    .line 39
    array-length p0, p1

    .line 40
    const v0, 0x989680

    .line 41
    .line 42
    .line 43
    if-le p0, v0, :cond_7

    .line 44
    .line 45
    :cond_1
    const/4 p0, 0x2

    .line 46
    move v0, p0

    .line 47
    :goto_0
    add-int/lit8 v1, v0, 0x4

    .line 48
    .line 49
    array-length v2, p1

    .line 50
    const/4 v3, -0x1

    .line 51
    if-gt v1, v2, :cond_4

    .line 52
    .line 53
    aget-byte v1, p1, v0

    .line 54
    .line 55
    if-ne v1, v3, :cond_4

    .line 56
    .line 57
    add-int/lit8 v2, v0, 0x2

    .line 58
    .line 59
    aget-byte v4, p1, v2

    .line 60
    .line 61
    and-int/lit16 v4, v4, 0xff

    .line 62
    .line 63
    shl-int/lit8 v4, v4, 0x8

    .line 64
    .line 65
    add-int/lit8 v5, v0, 0x3

    .line 66
    .line 67
    aget-byte v5, p1, v5

    .line 68
    .line 69
    and-int/lit16 v5, v5, 0xff

    .line 70
    .line 71
    or-int/2addr v4, v5

    .line 72
    if-ne v1, v3, :cond_3

    .line 73
    .line 74
    add-int/lit8 v1, v0, 0x1

    .line 75
    .line 76
    aget-byte v1, p1, v1

    .line 77
    .line 78
    const/16 v5, -0x26

    .line 79
    .line 80
    if-ne v1, v5, :cond_3

    .line 81
    .line 82
    :goto_1
    add-int/lit8 p0, v2, 0x2

    .line 83
    .line 84
    array-length v0, p1

    .line 85
    if-gt p0, v0, :cond_4

    .line 86
    .line 87
    aget-byte v0, p1, v2

    .line 88
    .line 89
    if-ne v0, v3, :cond_2

    .line 90
    .line 91
    add-int/lit8 v0, v2, 0x1

    .line 92
    .line 93
    aget-byte v0, p1, v0

    .line 94
    .line 95
    const/16 v1, -0x27

    .line 96
    .line 97
    if-eq v0, v1, :cond_5

    .line 98
    .line 99
    :cond_2
    add-int/lit8 v2, v2, 0x1

    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_3
    add-int/2addr v4, p0

    .line 103
    add-int/2addr v0, v4

    .line 104
    goto :goto_0

    .line 105
    :cond_4
    move p0, v3

    .line 106
    :cond_5
    if-eq p0, v3, :cond_6

    .line 107
    .line 108
    return p0

    .line 109
    :cond_6
    array-length p0, p1

    .line 110
    return p0

    .line 111
    :cond_7
    array-length p0, p1

    .line 112
    return p0
.end method

.method public final hashCode()I
    .locals 1

    .line 1
    iget-byte v0, p0, Lnu0;->W:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->hashCode()I

    .line 7
    .line 8
    .line 9
    move-result p0

    .line 10
    return p0

    .line 11
    :pswitch_0
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    invoke-virtual {p0}, Lkf;->hashCode()I

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    return p0

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x16
        :pswitch_0
    .end packed-switch
.end method

.method public final i(Lwq1;Ldr1;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Lnz;

    .line 4
    .line 5
    iget-object v1, v0, Lnz;->b0:Landroid/os/Handler;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    invoke-virtual {v1, v2}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 9
    .line 10
    .line 11
    iget-object v0, v0, Lnz;->d0:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    const/4 v4, 0x0

    .line 18
    :goto_0
    const/4 v5, -0x1

    .line 19
    if-ge v4, v3, :cond_0

    .line 20
    .line 21
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v6

    .line 25
    check-cast v6, Lmz;

    .line 26
    .line 27
    iget-object v6, v6, Lmz;->b:Lwq1;

    .line 28
    .line 29
    if-eq p1, v6, :cond_1

    .line 30
    .line 31
    add-int/lit8 v4, v4, 0x1

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_0
    move v4, v5

    .line 35
    :cond_1
    if-ne v4, v5, :cond_2

    .line 36
    .line 37
    return-void

    .line 38
    :cond_2
    add-int/lit8 v4, v4, 0x1

    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    if-ge v4, v3, :cond_3

    .line 45
    .line 46
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    move-object v2, v0

    .line 51
    check-cast v2, Lmz;

    .line 52
    .line 53
    :cond_3
    new-instance v0, Llz;

    .line 54
    .line 55
    invoke-direct {v0, p0, v2, p2, p1}, Llz;-><init>(Lnu0;Lmz;Ldr1;Lwq1;)V

    .line 56
    .line 57
    .line 58
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 59
    .line 60
    .line 61
    move-result-wide v2

    .line 62
    const-wide/16 v4, 0xc8

    .line 63
    .line 64
    add-long/2addr v2, v4

    .line 65
    invoke-virtual {v1, v0, p1, v2, v3}, Landroid/os/Handler;->postAtTime(Ljava/lang/Runnable;Ljava/lang/Object;J)Z

    .line 66
    .line 67
    .line 68
    return-void
.end method

.method public final j(Lqm;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lgw1;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final l(Ljava/lang/Exception;)V
    .locals 2

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lmv2;

    .line 4
    .line 5
    iget-object v0, p0, Lmv2;->a:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-boolean v1, p0, Lmv2;->b:Z

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    iput-boolean v1, p0, Lmv2;->b:Z

    .line 14
    .line 15
    iput-object p1, p0, Lmv2;->e:Ljava/lang/Exception;

    .line 16
    .line 17
    iget-object p1, p0, Lmv2;->a:Ljava/lang/Object;

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/lang/Object;->notifyAll()V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Lmv2;->e()V

    .line 23
    .line 24
    .line 25
    monitor-exit v0

    .line 26
    return-void

    .line 27
    :cond_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 28
    const-string p0, "Cannot set the error on a completed task."

    .line 29
    .line 30
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 35
    throw p0

    .line 36
    :catchall_0
    move-exception p0

    .line 37
    goto :goto_0
.end method

.method public final m(Lwq1;Landroid/view/MenuItem;)Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final n(Lqm;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lgw1;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final p(Lwq1;)Z
    .locals 1

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lj8;

    .line 4
    .line 5
    iget-object p0, p0, Lj8;->h0:Landroid/view/Window;

    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/view/Window;->getCallback()Landroid/view/Window$Callback;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const/16 v0, 0x6c

    .line 14
    .line 15
    invoke-interface {p0, v0, p1}, Landroid/view/Window$Callback;->onMenuOpened(ILandroid/view/Menu;)Z

    .line 16
    .line 17
    .line 18
    :cond_0
    const/4 p0, 0x1

    .line 19
    return p0
.end method

.method public final r()V
    .locals 3

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lac1;

    .line 4
    .line 5
    iget-object v0, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 6
    .line 7
    monitor-enter v0

    .line 8
    :try_start_0
    iget-object v1, p0, Lac1;->w:Ljava/util/concurrent/atomic/AtomicReference;

    .line 9
    .line 10
    const/4 v2, 0x0

    .line 11
    invoke-virtual {v1, v2}, Ljava/util/concurrent/atomic/AtomicReference;->getAndSet(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    check-cast v1, Ljava/lang/Integer;

    .line 16
    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    monitor-exit v0

    .line 20
    return-void

    .line 21
    :cond_0
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    invoke-virtual {p0}, Lac1;->L()I

    .line 26
    .line 27
    .line 28
    move-result v2

    .line 29
    if-eq v1, v2, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0}, Lac1;->Q()V

    .line 32
    .line 33
    .line 34
    :cond_1
    monitor-exit v0

    .line 35
    return-void

    .line 36
    :goto_0
    monitor-exit v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 37
    throw p0

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    goto :goto_0
.end method

.method public final s(Lcn;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Luz0;

    .line 4
    .line 5
    iget-object v0, p0, Luz0;->X:Lcn;

    .line 6
    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const/4 v0, 0x1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    const/4 v0, 0x0

    .line 12
    :goto_0
    const-string v1, "The result can only set once!"

    .line 13
    .line 14
    invoke-static {v1, v0}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 15
    .line 16
    .line 17
    iput-object p1, p0, Luz0;->X:Lcn;

    .line 18
    .line 19
    new-instance p1, Ljava/lang/StringBuilder;

    .line 20
    .line 21
    const-string v0, "FutureChain["

    .line 22
    .line 23
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 27
    .line 28
    .line 29
    const-string p0, "]"

    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 1

    .line 1
    iget-byte v0, p0, Lnu0;->W:B

    .line 2
    .line 3
    sparse-switch v0, :sswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    return-object p0

    .line 11
    :sswitch_0
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p0, Lkf;

    .line 14
    .line 15
    invoke-virtual {p0}, Lkf;->toString()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :sswitch_1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast p0, Ljava/lang/String;

    .line 23
    .line 24
    return-object p0

    .line 25
    :sswitch_data_0
    .sparse-switch
        0x0 -> :sswitch_1
        0x16 -> :sswitch_0
    .end sparse-switch
.end method

.method public final v(Lqm;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lnu0;->X:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast p0, Lgw1;

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    return-void
.end method
