.class public final Lcom/dsh/mobile/StageProgress;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/StageProgress$Handles;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/dsh/mobile/StageProgress;

.field private static final MAX_STEPS:I = 0x8

.field private static final TAG:Ljava/lang/String; = "DSH-Stage"

.field private static final classes$delegate:Lkotlin/Lazy;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/StageProgress;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/StageProgress;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/dsh/mobile/StageProgress;->INSTANCE:Lcom/dsh/mobile/StageProgress;

    .line 7
    .line 8
    new-instance v0, Lji1;

    .line 9
    .line 10
    const/16 v1, 0x10

    .line 11
    .line 12
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lxt2;

    .line 16
    .line 17
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    sput-object v1, Lcom/dsh/mobile/StageProgress;->classes$delegate:Lkotlin/Lazy;

    .line 21
    .line 22
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a()Lcom/dsh/mobile/StageProgress$Handles;
    .locals 1

    .line 1
    invoke-static {}, Lcom/dsh/mobile/StageProgress;->classes_delegate$lambda$0()Lcom/dsh/mobile/StageProgress$Handles;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private static final classes_delegate$lambda$0()Lcom/dsh/mobile/StageProgress$Handles;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/StageProgress;->INSTANCE:Lcom/dsh/mobile/StageProgress;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/dsh/mobile/StageProgress;->probe()Lcom/dsh/mobile/StageProgress$Handles;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    return-object v0
.end method

.method private final getClasses()Lcom/dsh/mobile/StageProgress$Handles;
    .locals 0

    .line 1
    sget-object p0, Lcom/dsh/mobile/StageProgress;->classes$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/dsh/mobile/StageProgress$Handles;

    .line 8
    .line 9
    return-object p0
.end method

.method private final probe()Lcom/dsh/mobile/StageProgress$Handles;
    .locals 12

    .line 1
    const-class p0, Ljava/util/List;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    const-string v0, "android.app.Notification$ProgressStyle"

    .line 5
    .line 6
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    move-result-object v3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_9

    .line 10
    :try_start_1
    const-string v0, "android.app.Notification$ProgressStyle$Point"

    .line 11
    .line 12
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    move-result-object v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 16
    goto :goto_0

    .line 17
    :catchall_0
    move-exception v0

    .line 18
    :try_start_2
    new-instance v2, Lye2;

    .line 19
    .line 20
    invoke-direct {v2, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 21
    .line 22
    .line 23
    move-object v0, v2

    .line 24
    :goto_0
    nop

    .line 25
    instance-of v2, v0, Lye2;

    .line 26
    .line 27
    if-eqz v2, :cond_0

    .line 28
    .line 29
    move-object v0, v1

    .line 30
    :cond_0
    move-object v2, v0

    .line 31
    check-cast v2, Ljava/lang/Class;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_9

    .line 32
    .line 33
    :try_start_3
    const-string v0, "android.app.Notification$ProgressStyle$Segment"

    .line 34
    .line 35
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    move-result-object v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 39
    goto :goto_1

    .line 40
    :catchall_1
    move-exception v0

    .line 41
    :try_start_4
    new-instance v4, Lye2;

    .line 42
    .line 43
    invoke-direct {v4, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 44
    .line 45
    .line 46
    move-object v0, v4

    .line 47
    :goto_1
    nop

    .line 48
    instance-of v4, v0, Lye2;

    .line 49
    .line 50
    if-eqz v4, :cond_1

    .line 51
    .line 52
    move-object v0, v1

    .line 53
    :cond_1
    move-object v4, v0

    .line 54
    check-cast v4, Ljava/lang/Class;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_9

    .line 55
    .line 56
    sget-object v5, Ljava/lang/Integer;->TYPE:Ljava/lang/Class;

    .line 57
    .line 58
    if-eqz v2, :cond_2

    .line 59
    .line 60
    :try_start_5
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    invoke-virtual {v2, v0}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 65
    .line 66
    .line 67
    move-result-object v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 68
    goto :goto_2

    .line 69
    :catchall_2
    move-exception v0

    .line 70
    :try_start_6
    new-instance v6, Lye2;

    .line 71
    .line 72
    invoke-direct {v6, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 73
    .line 74
    .line 75
    goto :goto_3

    .line 76
    :cond_2
    move-object v0, v1

    .line 77
    :goto_2
    move-object v6, v0

    .line 78
    :goto_3
    nop

    .line 79
    instance-of v0, v6, Lye2;

    .line 80
    .line 81
    if-eqz v0, :cond_3

    .line 82
    .line 83
    move-object v6, v1

    .line 84
    :cond_3
    check-cast v6, Ljava/lang/reflect/Constructor;
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_9

    .line 85
    .line 86
    if-eqz v4, :cond_4

    .line 87
    .line 88
    :try_start_7
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    invoke-virtual {v4, v0}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 93
    .line 94
    .line 95
    move-result-object v0
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_3

    .line 96
    goto :goto_4

    .line 97
    :catchall_3
    move-exception v0

    .line 98
    :try_start_8
    new-instance v7, Lye2;

    .line 99
    .line 100
    invoke-direct {v7, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 101
    .line 102
    .line 103
    goto :goto_5

    .line 104
    :cond_4
    move-object v0, v1

    .line 105
    :goto_4
    move-object v7, v0

    .line 106
    :goto_5
    nop

    .line 107
    instance-of v0, v7, Lye2;

    .line 108
    .line 109
    if-eqz v0, :cond_5

    .line 110
    .line 111
    move-object v7, v1

    .line 112
    :cond_5
    check-cast v7, Ljava/lang/reflect/Constructor;
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_9

    .line 113
    .line 114
    :try_start_9
    const-string v0, "setProgressPoints"

    .line 115
    .line 116
    filled-new-array {p0}, [Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    move-result-object v8

    .line 120
    invoke-virtual {v3, v0, v8}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 121
    .line 122
    .line 123
    move-result-object v0
    :try_end_9
    .catchall {:try_start_9 .. :try_end_9} :catchall_4

    .line 124
    goto :goto_6

    .line 125
    :catchall_4
    move-exception v0

    .line 126
    :try_start_a
    new-instance v8, Lye2;

    .line 127
    .line 128
    invoke-direct {v8, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 129
    .line 130
    .line 131
    move-object v0, v8

    .line 132
    :goto_6
    nop

    .line 133
    instance-of v8, v0, Lye2;

    .line 134
    .line 135
    if-eqz v8, :cond_6

    .line 136
    .line 137
    move-object v0, v1

    .line 138
    :cond_6
    move-object v8, v0

    .line 139
    check-cast v8, Ljava/lang/reflect/Method;
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_9

    .line 140
    .line 141
    :try_start_b
    const-string v0, "setProgressSegments"

    .line 142
    .line 143
    filled-new-array {p0}, [Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    move-result-object p0

    .line 147
    invoke-virtual {v3, v0, p0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 148
    .line 149
    .line 150
    move-result-object p0
    :try_end_b
    .catchall {:try_start_b .. :try_end_b} :catchall_5

    .line 151
    goto :goto_7

    .line 152
    :catchall_5
    move-exception v0

    .line 153
    move-object p0, v0

    .line 154
    :try_start_c
    new-instance v0, Lye2;

    .line 155
    .line 156
    invoke-direct {v0, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 157
    .line 158
    .line 159
    move-object p0, v0

    .line 160
    :goto_7
    nop

    .line 161
    instance-of v0, p0, Lye2;

    .line 162
    .line 163
    if-eqz v0, :cond_7

    .line 164
    .line 165
    move-object p0, v1

    .line 166
    :cond_7
    check-cast p0, Ljava/lang/reflect/Method;
    :try_end_c
    .catchall {:try_start_c .. :try_end_c} :catchall_9

    .line 167
    .line 168
    if-eqz v8, :cond_8

    .line 169
    .line 170
    if-nez v6, :cond_9

    .line 171
    .line 172
    :cond_8
    if-eqz p0, :cond_11

    .line 173
    .line 174
    if-eqz v7, :cond_11

    .line 175
    .line 176
    :cond_9
    const-string v9, "setColor"

    .line 177
    .line 178
    if-eqz v2, :cond_a

    .line 179
    .line 180
    :try_start_d
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 181
    .line 182
    .line 183
    move-result-object v0

    .line 184
    invoke-virtual {v2, v9, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 185
    .line 186
    .line 187
    move-result-object v0
    :try_end_d
    .catchall {:try_start_d .. :try_end_d} :catchall_6

    .line 188
    goto :goto_8

    .line 189
    :catchall_6
    move-exception v0

    .line 190
    :try_start_e
    new-instance v2, Lye2;

    .line 191
    .line 192
    invoke-direct {v2, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 193
    .line 194
    .line 195
    goto :goto_9

    .line 196
    :cond_a
    move-object v0, v1

    .line 197
    :goto_8
    move-object v2, v0

    .line 198
    :goto_9
    nop

    .line 199
    instance-of v0, v2, Lye2;

    .line 200
    .line 201
    if-eqz v0, :cond_b

    .line 202
    .line 203
    move-object v2, v1

    .line 204
    :cond_b
    check-cast v2, Ljava/lang/reflect/Method;
    :try_end_e
    .catchall {:try_start_e .. :try_end_e} :catchall_9

    .line 205
    .line 206
    if-eqz v4, :cond_c

    .line 207
    .line 208
    :try_start_f
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 209
    .line 210
    .line 211
    move-result-object v0

    .line 212
    invoke-virtual {v4, v9, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 213
    .line 214
    .line 215
    move-result-object v0
    :try_end_f
    .catchall {:try_start_f .. :try_end_f} :catchall_7

    .line 216
    goto :goto_a

    .line 217
    :catchall_7
    move-exception v0

    .line 218
    :try_start_10
    new-instance v4, Lye2;

    .line 219
    .line 220
    invoke-direct {v4, v0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 221
    .line 222
    .line 223
    goto :goto_b

    .line 224
    :cond_c
    move-object v0, v1

    .line 225
    :goto_a
    move-object v4, v0

    .line 226
    :goto_b
    nop

    .line 227
    instance-of v0, v4, Lye2;

    .line 228
    .line 229
    if-eqz v0, :cond_d

    .line 230
    .line 231
    move-object v4, v1

    .line 232
    :cond_d
    check-cast v4, Ljava/lang/reflect/Method;
    :try_end_10
    .catchall {:try_start_10 .. :try_end_10} :catchall_9

    .line 233
    .line 234
    if-nez v6, :cond_e

    .line 235
    .line 236
    move-object v8, v1

    .line 237
    :cond_e
    if-nez v7, :cond_f

    .line 238
    .line 239
    move-object v9, v1

    .line 240
    goto :goto_c

    .line 241
    :cond_f
    move-object v9, p0

    .line 242
    :goto_c
    :try_start_11
    const-string p0, "setProgress"

    .line 243
    .line 244
    filled-new-array {v5}, [Ljava/lang/Class;

    .line 245
    .line 246
    .line 247
    move-result-object v0

    .line 248
    invoke-virtual {v3, p0, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 249
    .line 250
    .line 251
    move-result-object p0
    :try_end_11
    .catchall {:try_start_11 .. :try_end_11} :catchall_8

    .line 252
    goto :goto_d

    .line 253
    :catchall_8
    move-exception v0

    .line 254
    move-object p0, v0

    .line 255
    :try_start_12
    new-instance v0, Lye2;

    .line 256
    .line 257
    invoke-direct {v0, p0}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 258
    .line 259
    .line 260
    move-object p0, v0

    .line 261
    :goto_d
    nop

    .line 262
    instance-of v0, p0, Lye2;

    .line 263
    .line 264
    if-eqz v0, :cond_10

    .line 265
    .line 266
    move-object p0, v1

    .line 267
    :cond_10
    move-object v10, p0

    .line 268
    check-cast v10, Ljava/lang/reflect/Method;

    .line 269
    .line 270
    move-object v5, v2

    .line 271
    new-instance v2, Lcom/dsh/mobile/StageProgress$Handles;

    .line 272
    .line 273
    move-object v11, v7

    .line 274
    move-object v7, v4

    .line 275
    move-object v4, v6

    .line 276
    move-object v6, v11

    .line 277
    invoke-direct/range {v2 .. v10}, Lcom/dsh/mobile/StageProgress$Handles;-><init>(Ljava/lang/Class;Ljava/lang/reflect/Constructor;Ljava/lang/reflect/Method;Ljava/lang/reflect/Constructor;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;Ljava/lang/reflect/Method;)V
    :try_end_12
    .catchall {:try_start_12 .. :try_end_12} :catchall_9

    .line 278
    .line 279
    .line 280
    move-object v1, v2

    .line 281
    nop

    .line 282
    :catchall_9
    :cond_11
    return-object v1
.end method


# virtual methods
.method public final style(IILjava/lang/String;)Landroid/app/Notification$Style;
    .locals 12

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/16 v0, 0x8

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-static {p2, v1, v0}, Lhw3;->c(III)I

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    const/4 v0, 0x2

    .line 12
    const/4 v2, 0x0

    .line 13
    if-ge p2, v0, :cond_0

    .line 14
    .line 15
    return-object v2

    .line 16
    :cond_0
    add-int/lit8 v0, p2, -0x1

    .line 17
    .line 18
    invoke-static {p1, v1, v0}, Lhw3;->c(III)I

    .line 19
    .line 20
    .line 21
    move-result p1

    .line 22
    invoke-direct {p0}, Lcom/dsh/mobile/StageProgress;->getClasses()Lcom/dsh/mobile/StageProgress$Handles;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    if-nez p0, :cond_1

    .line 27
    .line 28
    return-object v2

    .line 29
    :cond_1
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    if-lez v3, :cond_3

    .line 34
    .line 35
    :try_start_0
    invoke-static {p3}, Landroid/graphics/Color;->parseColor(Ljava/lang/String;)I

    .line 36
    .line 37
    .line 38
    move-result p3

    .line 39
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 40
    .line 41
    .line 42
    move-result-object p3
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 43
    goto :goto_0

    .line 44
    :catchall_0
    move-exception p3

    .line 45
    new-instance v3, Lye2;

    .line 46
    .line 47
    invoke-direct {v3, p3}, Lye2;-><init>(Ljava/lang/Throwable;)V

    .line 48
    .line 49
    .line 50
    move-object p3, v3

    .line 51
    :goto_0
    nop

    .line 52
    instance-of v3, p3, Lye2;

    .line 53
    .line 54
    if-eqz v3, :cond_2

    .line 55
    .line 56
    move-object p3, v2

    .line 57
    :cond_2
    check-cast p3, Ljava/lang/Integer;

    .line 58
    .line 59
    goto :goto_1

    .line 60
    :cond_3
    move-object p3, v2

    .line 61
    :goto_1
    :try_start_1
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getStyleClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    move-result-object v3

    .line 65
    invoke-virtual {v3, v2}, Ljava/lang/Class;->getDeclaredConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 66
    .line 67
    .line 68
    move-result-object v3

    .line 69
    invoke-virtual {v3, v2}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 70
    .line 71
    .line 72
    move-result-object v3

    .line 73
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSetPoints()Ljava/lang/reflect/Method;

    .line 74
    .line 75
    .line 76
    move-result-object v4

    .line 77
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSetSegments()Ljava/lang/reflect/Method;

    .line 78
    .line 79
    .line 80
    move-result-object v5

    .line 81
    const/16 v6, 0x64

    .line 82
    .line 83
    const/4 v7, 0x1

    .line 84
    if-eqz v4, :cond_7

    .line 85
    .line 86
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getPointCtor()Ljava/lang/reflect/Constructor;

    .line 87
    .line 88
    .line 89
    move-result-object v8

    .line 90
    if-eqz v8, :cond_7

    .line 91
    .line 92
    new-instance v5, Ljava/util/ArrayList;

    .line 93
    .line 94
    invoke-direct {v5, p2}, Ljava/util/ArrayList;-><init>(I)V

    .line 95
    .line 96
    .line 97
    move v8, v1

    .line 98
    :goto_2
    if-ge v8, p2, :cond_6

    .line 99
    .line 100
    if-ne p2, v7, :cond_4

    .line 101
    .line 102
    move v9, v1

    .line 103
    goto :goto_3

    .line 104
    :cond_4
    mul-int/lit8 v9, v8, 0x64

    .line 105
    .line 106
    div-int/2addr v9, v0

    .line 107
    :goto_3
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getPointCtor()Ljava/lang/reflect/Constructor;

    .line 108
    .line 109
    .line 110
    move-result-object v10

    .line 111
    invoke-static {v9}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 112
    .line 113
    .line 114
    move-result-object v9

    .line 115
    filled-new-array {v9}, [Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v9

    .line 119
    invoke-virtual {v10, v9}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 120
    .line 121
    .line 122
    move-result-object v9

    .line 123
    if-eqz p3, :cond_5

    .line 124
    .line 125
    if-gt v8, p1, :cond_5

    .line 126
    .line 127
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getPointColor()Ljava/lang/reflect/Method;

    .line 128
    .line 129
    .line 130
    move-result-object v10
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_3

    .line 131
    if-eqz v10, :cond_5

    .line 132
    .line 133
    :try_start_2
    filled-new-array {p3}, [Ljava/lang/Object;

    .line 134
    .line 135
    .line 136
    move-result-object v11

    .line 137
    invoke-virtual {v10, v9, v11}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 138
    .line 139
    .line 140
    :catchall_1
    :cond_5
    :try_start_3
    invoke-virtual {v5, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 141
    .line 142
    .line 143
    add-int/lit8 v8, v8, 0x1

    .line 144
    .line 145
    goto :goto_2

    .line 146
    :cond_6
    filled-new-array {v5}, [Ljava/lang/Object;

    .line 147
    .line 148
    .line 149
    move-result-object p3

    .line 150
    invoke-virtual {v4, v3, p3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 151
    .line 152
    .line 153
    goto :goto_5

    .line 154
    :cond_7
    if-eqz v5, :cond_b

    .line 155
    .line 156
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSegmentCtor()Ljava/lang/reflect/Constructor;

    .line 157
    .line 158
    .line 159
    move-result-object v0

    .line 160
    if-eqz v0, :cond_b

    .line 161
    .line 162
    div-int v0, v6, p2

    .line 163
    .line 164
    new-instance v4, Ljava/util/ArrayList;

    .line 165
    .line 166
    invoke-direct {v4, p2}, Ljava/util/ArrayList;-><init>(I)V

    .line 167
    .line 168
    .line 169
    :goto_4
    if-ge v1, p2, :cond_9

    .line 170
    .line 171
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSegmentCtor()Ljava/lang/reflect/Constructor;

    .line 172
    .line 173
    .line 174
    move-result-object v8

    .line 175
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 176
    .line 177
    .line 178
    move-result-object v9

    .line 179
    filled-new-array {v9}, [Ljava/lang/Object;

    .line 180
    .line 181
    .line 182
    move-result-object v9

    .line 183
    invoke-virtual {v8, v9}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 184
    .line 185
    .line 186
    move-result-object v8

    .line 187
    if-eqz p3, :cond_8

    .line 188
    .line 189
    if-gt v1, p1, :cond_8

    .line 190
    .line 191
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSegmentColor()Ljava/lang/reflect/Method;

    .line 192
    .line 193
    .line 194
    move-result-object v9
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_3

    .line 195
    if-eqz v9, :cond_8

    .line 196
    .line 197
    :try_start_4
    filled-new-array {p3}, [Ljava/lang/Object;

    .line 198
    .line 199
    .line 200
    move-result-object v10

    .line 201
    invoke-virtual {v9, v8, v10}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 202
    .line 203
    .line 204
    :catchall_2
    :cond_8
    :try_start_5
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 205
    .line 206
    .line 207
    add-int/lit8 v1, v1, 0x1

    .line 208
    .line 209
    goto :goto_4

    .line 210
    :cond_9
    filled-new-array {v4}, [Ljava/lang/Object;

    .line 211
    .line 212
    .line 213
    move-result-object p3

    .line 214
    invoke-virtual {v5, v3, p3}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 215
    .line 216
    .line 217
    :goto_5
    invoke-virtual {p0}, Lcom/dsh/mobile/StageProgress$Handles;->getSetProgress()Ljava/lang/reflect/Method;

    .line 218
    .line 219
    .line 220
    move-result-object p0

    .line 221
    if-eqz p0, :cond_a

    .line 222
    .line 223
    add-int/2addr p1, v7

    .line 224
    mul-int/2addr p1, v6

    .line 225
    div-int/2addr p1, p2

    .line 226
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 227
    .line 228
    .line 229
    move-result-object p1

    .line 230
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 231
    .line 232
    .line 233
    move-result-object p1

    .line 234
    invoke-virtual {p0, v3, p1}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 235
    .line 236
    .line 237
    :cond_a
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 238
    .line 239
    .line 240
    check-cast v3, Landroid/app/Notification$Style;
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 241
    .line 242
    move-object v2, v3

    .line 243
    goto :goto_6

    .line 244
    :cond_b
    return-object v2

    .line 245
    :catchall_3
    move-exception p0

    .line 246
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 247
    .line 248
    .line 249
    move-result-object p0

    .line 250
    const-string p1, "progress style not available: "

    .line 251
    .line 252
    const-string p2, "DSH-Stage"

    .line 253
    .line 254
    invoke-static {p1, p0, p2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 255
    .line 256
    .line 257
    :goto_6
    return-object v2
.end method
