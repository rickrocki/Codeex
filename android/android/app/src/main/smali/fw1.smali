.class public final Lfw1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhk;
.implements Lb43;
.implements Luk3;
.implements Lm43;
.implements Llu0;
.implements Ltr2;
.implements Ll33;
.implements Ljavax/inject/Provider;
.implements Lmj0;


# static fields
.field public static W:Lfw1;

.field public static final X:Lfw1;

.field public static final Y:Lfw1;

.field public static final Z:Lfw1;

.field public static final a0:Lfw1;

.field public static final b0:Lfw1;

.field public static final c0:Lfw1;

.field public static final synthetic d0:Lfw1;


# direct methods
.method static synthetic constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lfw1;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lfw1;->X:Lfw1;

    .line 7
    .line 8
    new-instance v0, Lfw1;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v0, Lfw1;->Y:Lfw1;

    .line 14
    .line 15
    new-instance v0, Lfw1;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 18
    .line 19
    .line 20
    sput-object v0, Lfw1;->Z:Lfw1;

    .line 21
    .line 22
    new-instance v0, Lfw1;

    .line 23
    .line 24
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 25
    .line 26
    .line 27
    sput-object v0, Lfw1;->a0:Lfw1;

    .line 28
    .line 29
    new-instance v0, Lfw1;

    .line 30
    .line 31
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 32
    .line 33
    .line 34
    sput-object v0, Lfw1;->b0:Lfw1;

    .line 35
    .line 36
    new-instance v0, Lfw1;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 39
    .line 40
    .line 41
    sput-object v0, Lfw1;->c0:Lfw1;

    .line 42
    .line 43
    new-instance v0, Lfw1;

    .line 44
    .line 45
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 46
    .line 47
    .line 48
    sput-object v0, Lfw1;->d0:Lfw1;

    .line 49
    .line 50
    return-void
.end method

.method public static a(Ljava/lang/String;)Lfm;
    .locals 14

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, La;->a:[B

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    :goto_0
    const/16 v1, 0x9

    .line 11
    .line 12
    const/16 v2, 0x20

    .line 13
    .line 14
    const/16 v3, 0xd

    .line 15
    .line 16
    const/16 v4, 0xa

    .line 17
    .line 18
    if-lez v0, :cond_1

    .line 19
    .line 20
    add-int/lit8 v5, v0, -0x1

    .line 21
    .line 22
    invoke-virtual {p0, v5}, Ljava/lang/String;->charAt(I)C

    .line 23
    .line 24
    .line 25
    move-result v5

    .line 26
    const/16 v6, 0x3d

    .line 27
    .line 28
    if-eq v5, v6, :cond_0

    .line 29
    .line 30
    if-eq v5, v4, :cond_0

    .line 31
    .line 32
    if-eq v5, v3, :cond_0

    .line 33
    .line 34
    if-eq v5, v2, :cond_0

    .line 35
    .line 36
    if-ne v5, v1, :cond_1

    .line 37
    .line 38
    :cond_0
    add-int/lit8 v0, v0, -0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    int-to-long v5, v0

    .line 42
    const-wide/16 v7, 0x6

    .line 43
    .line 44
    mul-long/2addr v5, v7

    .line 45
    const-wide/16 v7, 0x8

    .line 46
    .line 47
    div-long/2addr v5, v7

    .line 48
    long-to-int v5, v5

    .line 49
    new-array v6, v5, [B

    .line 50
    .line 51
    const/4 v7, 0x0

    .line 52
    move v8, v7

    .line 53
    move v9, v8

    .line 54
    move v10, v9

    .line 55
    :goto_1
    const/4 v11, 0x0

    .line 56
    if-ge v7, v0, :cond_8

    .line 57
    .line 58
    invoke-virtual {p0, v7}, Ljava/lang/String;->charAt(I)C

    .line 59
    .line 60
    .line 61
    move-result v12

    .line 62
    const/16 v13, 0x41

    .line 63
    .line 64
    if-gt v13, v12, :cond_2

    .line 65
    .line 66
    const/16 v13, 0x5b

    .line 67
    .line 68
    if-ge v12, v13, :cond_2

    .line 69
    .line 70
    add-int/lit8 v12, v12, -0x41

    .line 71
    .line 72
    goto :goto_2

    .line 73
    :cond_2
    const/16 v13, 0x61

    .line 74
    .line 75
    if-gt v13, v12, :cond_3

    .line 76
    .line 77
    const/16 v13, 0x7b

    .line 78
    .line 79
    if-ge v12, v13, :cond_3

    .line 80
    .line 81
    add-int/lit8 v12, v12, -0x47

    .line 82
    .line 83
    goto :goto_2

    .line 84
    :cond_3
    const/16 v13, 0x30

    .line 85
    .line 86
    if-gt v13, v12, :cond_4

    .line 87
    .line 88
    const/16 v13, 0x3a

    .line 89
    .line 90
    if-ge v12, v13, :cond_4

    .line 91
    .line 92
    add-int/lit8 v12, v12, 0x4

    .line 93
    .line 94
    goto :goto_2

    .line 95
    :cond_4
    const/16 v13, 0x2b

    .line 96
    .line 97
    if-eq v12, v13, :cond_6

    .line 98
    .line 99
    const/16 v13, 0x2d

    .line 100
    .line 101
    if-eq v12, v13, :cond_6

    .line 102
    .line 103
    const/16 v13, 0x2f

    .line 104
    .line 105
    if-eq v12, v13, :cond_5

    .line 106
    .line 107
    const/16 v13, 0x5f

    .line 108
    .line 109
    if-eq v12, v13, :cond_5

    .line 110
    .line 111
    if-eq v12, v4, :cond_7

    .line 112
    .line 113
    if-eq v12, v3, :cond_7

    .line 114
    .line 115
    if-eq v12, v2, :cond_7

    .line 116
    .line 117
    if-ne v12, v1, :cond_b

    .line 118
    .line 119
    goto :goto_3

    .line 120
    :cond_5
    const/16 v12, 0x3f

    .line 121
    .line 122
    goto :goto_2

    .line 123
    :cond_6
    const/16 v12, 0x3e

    .line 124
    .line 125
    :goto_2
    shl-int/lit8 v9, v9, 0x6

    .line 126
    .line 127
    or-int/2addr v9, v12

    .line 128
    add-int/lit8 v8, v8, 0x1

    .line 129
    .line 130
    rem-int/lit8 v11, v8, 0x4

    .line 131
    .line 132
    if-nez v11, :cond_7

    .line 133
    .line 134
    add-int/lit8 v11, v10, 0x1

    .line 135
    .line 136
    shr-int/lit8 v12, v9, 0x10

    .line 137
    .line 138
    int-to-byte v12, v12

    .line 139
    aput-byte v12, v6, v10

    .line 140
    .line 141
    add-int/lit8 v12, v10, 0x2

    .line 142
    .line 143
    shr-int/lit8 v13, v9, 0x8

    .line 144
    .line 145
    int-to-byte v13, v13

    .line 146
    aput-byte v13, v6, v11

    .line 147
    .line 148
    add-int/lit8 v10, v10, 0x3

    .line 149
    .line 150
    int-to-byte v11, v9

    .line 151
    aput-byte v11, v6, v12

    .line 152
    .line 153
    :cond_7
    :goto_3
    add-int/lit8 v7, v7, 0x1

    .line 154
    .line 155
    goto :goto_1

    .line 156
    :cond_8
    rem-int/lit8 v8, v8, 0x4

    .line 157
    .line 158
    const/4 p0, 0x1

    .line 159
    if-eq v8, p0, :cond_b

    .line 160
    .line 161
    const/4 p0, 0x2

    .line 162
    if-eq v8, p0, :cond_9

    .line 163
    .line 164
    const/4 p0, 0x3

    .line 165
    if-ne v8, p0, :cond_a

    .line 166
    .line 167
    shl-int/lit8 v9, v9, 0x6

    .line 168
    .line 169
    add-int/lit8 p0, v10, 0x1

    .line 170
    .line 171
    shr-int/lit8 v0, v9, 0x10

    .line 172
    .line 173
    int-to-byte v0, v0

    .line 174
    aput-byte v0, v6, v10

    .line 175
    .line 176
    add-int/lit8 v10, v10, 0x2

    .line 177
    .line 178
    shr-int/lit8 v9, v9, 0x8

    .line 179
    .line 180
    int-to-byte v0, v9

    .line 181
    aput-byte v0, v6, p0

    .line 182
    .line 183
    goto :goto_4

    .line 184
    :cond_9
    shl-int/lit8 v9, v9, 0xc

    .line 185
    .line 186
    add-int/lit8 p0, v10, 0x1

    .line 187
    .line 188
    shr-int/lit8 v9, v9, 0x10

    .line 189
    .line 190
    int-to-byte v0, v9

    .line 191
    aput-byte v0, v6, v10

    .line 192
    .line 193
    move v10, p0

    .line 194
    :cond_a
    :goto_4
    if-eq v10, v5, :cond_c

    .line 195
    .line 196
    invoke-static {v6, v10}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 197
    .line 198
    .line 199
    move-result-object v6

    .line 200
    goto :goto_5

    .line 201
    :cond_b
    move-object v6, v11

    .line 202
    :cond_c
    :goto_5
    if-eqz v6, :cond_d

    .line 203
    .line 204
    new-instance p0, Lfm;

    .line 205
    .line 206
    invoke-direct {p0, v6}, Lfm;-><init>([B)V

    .line 207
    .line 208
    .line 209
    return-object p0

    .line 210
    :cond_d
    return-object v11
.end method

.method public static f(Ljava/lang/String;)Lfm;
    .locals 5

    .line 1
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    rem-int/lit8 v0, v0, 0x2

    .line 6
    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/String;->length()I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    div-int/lit8 v0, v0, 0x2

    .line 14
    .line 15
    new-array v1, v0, [B

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    :goto_0
    if-ge v2, v0, :cond_0

    .line 19
    .line 20
    shl-int/lit8 v3, v2, 0x1

    .line 21
    .line 22
    invoke-virtual {p0, v3}, Ljava/lang/String;->charAt(I)C

    .line 23
    .line 24
    .line 25
    move-result v4

    .line 26
    invoke-static {v4}, Lib;->a(C)I

    .line 27
    .line 28
    .line 29
    move-result v4

    .line 30
    shl-int/lit8 v4, v4, 0x4

    .line 31
    .line 32
    add-int/lit8 v3, v3, 0x1

    .line 33
    .line 34
    invoke-virtual {p0, v3}, Ljava/lang/String;->charAt(I)C

    .line 35
    .line 36
    .line 37
    move-result v3

    .line 38
    invoke-static {v3}, Lib;->a(C)I

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    add-int/2addr v3, v4

    .line 43
    int-to-byte v3, v3

    .line 44
    aput-byte v3, v1, v2

    .line 45
    .line 46
    add-int/lit8 v2, v2, 0x1

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :cond_0
    new-instance p0, Lfm;

    .line 50
    .line 51
    invoke-direct {p0, v1}, Lfm;-><init>([B)V

    .line 52
    .line 53
    .line 54
    return-object p0

    .line 55
    :cond_1
    const-string v0, "Unexpected hex string: "

    .line 56
    .line 57
    invoke-virtual {v0, p0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-static {p0}, Lkk;->e(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    const/4 p0, 0x0

    .line 65
    return-object p0
.end method

.method public static g(Ljava/lang/String;)Lfm;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lfm;

    .line 5
    .line 6
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 7
    .line 8
    invoke-virtual {p0, v1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-direct {v0, v1}, Lfm;-><init>([B)V

    .line 16
    .line 17
    .line 18
    iput-object p0, v0, Lfm;->Y:Ljava/lang/String;

    .line 19
    .line 20
    return-object v0
.end method

.method public static k(Ljava/lang/String;)Lz00;
    .locals 2

    .line 1
    new-instance v0, Lz00;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lz00;-><init>(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    sget-object v1, Lz00;->c:Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-interface {v1, p0, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    return-object v0
.end method

.method public static m([B)Lfm;
    .locals 8

    .line 1
    sget-object v0, Lfm;->Z:Lfm;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    array-length v0, p0

    .line 7
    array-length v1, p0

    .line 8
    int-to-long v2, v1

    .line 9
    const-wide/16 v4, 0x0

    .line 10
    .line 11
    int-to-long v6, v0

    .line 12
    invoke-static/range {v2 .. v7}, Lzj;->a(JJJ)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lfm;

    .line 16
    .line 17
    const/4 v2, 0x0

    .line 18
    invoke-static {p0, v2, v0}, Lbb;->m([BII)[B

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    invoke-direct {v1, p0}, Lfm;-><init>([B)V

    .line 23
    .line 24
    .line 25
    return-object v1
.end method


# virtual methods
.method public final b()Lcu1;
    .locals 0

    .line 1
    invoke-static {}, Lcu1;->j()Lcu1;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final c(Lpo;Lq60;)Ljava/lang/Object;
    .locals 0

    .line 1
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final d()Z
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final e(Landroid/app/Activity;)Landroid/graphics/Rect;
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-virtual {p0}, Landroid/content/res/Resources;->getConfiguration()Landroid/content/res/Configuration;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    :try_start_0
    const-class v0, Landroid/content/res/Configuration;

    .line 10
    .line 11
    const-string v1, "windowConfiguration"

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getDeclaredField(Ljava/lang/String;)Ljava/lang/reflect/Field;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    const/4 v1, 0x1

    .line 18
    invoke-virtual {v0, v1}, Ljava/lang/reflect/AccessibleObject;->setAccessible(Z)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Field;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    const-string v1, "getBounds"

    .line 30
    .line 31
    const/4 v2, 0x0

    .line 32
    invoke-virtual {v0, v1, v2}, Ljava/lang/Class;->getDeclaredMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    new-instance v1, Landroid/graphics/Rect;

    .line 37
    .line 38
    invoke-virtual {v0, p0, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    check-cast p0, Landroid/graphics/Rect;

    .line 46
    .line 47
    invoke-direct {v1, p0}, Landroid/graphics/Rect;-><init>(Landroid/graphics/Rect;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    .line 50
    return-object v1

    .line 51
    :catch_0
    move-exception p0

    .line 52
    instance-of v0, p0, Ljava/lang/NoSuchFieldException;

    .line 53
    .line 54
    if-nez v0, :cond_0

    .line 55
    .line 56
    instance-of v0, p0, Ljava/lang/NoSuchMethodException;

    .line 57
    .line 58
    if-nez v0, :cond_0

    .line 59
    .line 60
    instance-of v0, p0, Ljava/lang/IllegalAccessException;

    .line 61
    .line 62
    if-nez v0, :cond_0

    .line 63
    .line 64
    instance-of v0, p0, Ljava/lang/reflect/InvocationTargetException;

    .line 65
    .line 66
    if-nez v0, :cond_0

    .line 67
    .line 68
    throw p0

    .line 69
    :cond_0
    sget-object v0, Lhk;->b:Lgk;

    .line 70
    .line 71
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 72
    .line 73
    .line 74
    sget-object v0, Lgk;->b:Ljava/lang/String;

    .line 75
    .line 76
    invoke-static {v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 77
    .line 78
    .line 79
    sget-object p0, Lew1;->Y:Lew1;

    .line 80
    .line 81
    invoke-virtual {p0, p1}, Lew1;->e(Landroid/app/Activity;)Landroid/graphics/Rect;

    .line 82
    .line 83
    .line 84
    move-result-object p0

    .line 85
    return-object p0
.end method

.method public final get()Ljava/lang/Object;
    .locals 15

    .line 1
    new-instance p0, Liw1;

    .line 2
    .line 3
    const/16 v0, 0x17

    .line 4
    .line 5
    invoke-direct {p0, v0}, Liw1;-><init>(B)V

    .line 6
    .line 7
    .line 8
    new-instance v0, Ljava/util/HashMap;

    .line 9
    .line 10
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    sget-object v6, Ljava/util/Collections;->EMPTY_SET:Ljava/util/Set;

    .line 14
    .line 15
    const/4 v7, 0x0

    .line 16
    const-string v8, "Null flags"

    .line 17
    .line 18
    if-eqz v6, :cond_4

    .line 19
    .line 20
    new-instance v1, Lmf;

    .line 21
    .line 22
    const-wide/16 v2, 0x7530

    .line 23
    .line 24
    const-wide/32 v4, 0x5265c00

    .line 25
    .line 26
    .line 27
    invoke-direct/range {v1 .. v6}, Lmf;-><init>(JJLjava/util/Set;)V

    .line 28
    .line 29
    .line 30
    sget-object v2, Lq52;->W:Lq52;

    .line 31
    .line 32
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    if-eqz v6, :cond_3

    .line 36
    .line 37
    new-instance v1, Lmf;

    .line 38
    .line 39
    const-wide/16 v2, 0x3e8

    .line 40
    .line 41
    const-wide/32 v4, 0x5265c00

    .line 42
    .line 43
    .line 44
    invoke-direct/range {v1 .. v6}, Lmf;-><init>(JJLjava/util/Set;)V

    .line 45
    .line 46
    .line 47
    sget-object v2, Lq52;->Y:Lq52;

    .line 48
    .line 49
    invoke-virtual {v0, v2, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 50
    .line 51
    .line 52
    if-eqz v6, :cond_2

    .line 53
    .line 54
    sget-object v1, Lgi2;->W:Lgi2;

    .line 55
    .line 56
    sget-object v2, Lgi2;->X:Lgi2;

    .line 57
    .line 58
    filled-new-array {v1, v2}, [Lgi2;

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    new-instance v2, Ljava/util/HashSet;

    .line 63
    .line 64
    invoke-static {v1}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-direct {v2, v1}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 69
    .line 70
    .line 71
    invoke-static {v2}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 72
    .line 73
    .line 74
    move-result-object v14

    .line 75
    if-eqz v14, :cond_1

    .line 76
    .line 77
    new-instance v9, Lmf;

    .line 78
    .line 79
    const-wide/32 v10, 0x5265c00

    .line 80
    .line 81
    .line 82
    const-wide/32 v12, 0x5265c00

    .line 83
    .line 84
    .line 85
    invoke-direct/range {v9 .. v14}, Lmf;-><init>(JJLjava/util/Set;)V

    .line 86
    .line 87
    .line 88
    sget-object v1, Lq52;->X:Lq52;

    .line 89
    .line 90
    invoke-virtual {v0, v1, v9}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0}, Ljava/util/HashMap;->keySet()Ljava/util/Set;

    .line 94
    .line 95
    .line 96
    move-result-object v1

    .line 97
    invoke-interface {v1}, Ljava/util/Set;->size()I

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    invoke-static {}, Lq52;->values()[Lq52;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    array-length v2, v2

    .line 106
    if-lt v1, v2, :cond_0

    .line 107
    .line 108
    new-instance v1, Ljava/util/HashMap;

    .line 109
    .line 110
    new-instance v1, Llf;

    .line 111
    .line 112
    invoke-direct {v1, p0, v0}, Llf;-><init>(Lp10;Ljava/util/HashMap;)V

    .line 113
    .line 114
    .line 115
    return-object v1

    .line 116
    :cond_0
    const-string p0, "Not all priorities have been configured"

    .line 117
    .line 118
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    return-object v7

    .line 122
    :cond_1
    invoke-static {v8}, Lkk;->n(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    return-object v7

    .line 126
    :cond_2
    invoke-static {v8}, Lkk;->n(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    return-object v7

    .line 130
    :cond_3
    invoke-static {v8}, Lkk;->n(Ljava/lang/String;)V

    .line 131
    .line 132
    .line 133
    return-object v7

    .line 134
    :cond_4
    invoke-static {v8}, Lkk;->n(Ljava/lang/String;)V

    .line 135
    .line 136
    .line 137
    return-object v7
.end method

.method public final h()Lm33;
    .locals 0

    .line 1
    new-instance p0, Lqs1;

    .line 2
    .line 3
    invoke-direct {p0}, Lqs1;-><init>()V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method public final i(Landroid/content/Context;Ljava/lang/String;Lkj0;)Llj0;
    .locals 1

    .line 1
    new-instance p0, Llj0;

    .line 2
    .line 3
    invoke-direct {p0}, Llj0;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-interface {p3, p1, p2}, Lkj0;->f(Landroid/content/Context;Ljava/lang/String;)I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    iput v0, p0, Llj0;->a:I

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    const/4 p1, -0x1

    .line 15
    iput p1, p0, Llj0;->c:I

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    const/4 v0, 0x1

    .line 19
    invoke-interface {p3, p1, p2, v0}, Lkj0;->c(Landroid/content/Context;Ljava/lang/String;Z)I

    .line 20
    .line 21
    .line 22
    move-result p1

    .line 23
    iput p1, p0, Llj0;->b:I

    .line 24
    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    iput v0, p0, Llj0;->c:I

    .line 28
    .line 29
    :cond_1
    return-object p0
.end method

.method public final declared-synchronized j(Ljava/lang/String;)Lz00;
    .locals 6

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 3
    .line 4
    .line 5
    sget-object v0, Lz00;->c:Ljava/util/LinkedHashMap;

    .line 6
    .line 7
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    check-cast v1, Lz00;

    .line 12
    .line 13
    if-nez v1, :cond_3

    .line 14
    .line 15
    const-string v1, "SSL_"

    .line 16
    .line 17
    const-string v2, "TLS_"

    .line 18
    .line 19
    const/4 v3, 0x0

    .line 20
    invoke-static {p1, v2, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 21
    .line 22
    .line 23
    move-result v4

    .line 24
    const/4 v5, 0x4

    .line 25
    if-eqz v4, :cond_0

    .line 26
    .line 27
    invoke-virtual {p1, v5}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-virtual {v1, v2}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    goto :goto_0

    .line 36
    :cond_0
    invoke-static {p1, v1, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_1

    .line 41
    .line 42
    invoke-virtual {p1, v5}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-virtual {v2, v1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    goto :goto_0

    .line 51
    :cond_1
    move-object v1, p1

    .line 52
    :goto_0
    invoke-virtual {v0, v1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    check-cast v1, Lz00;

    .line 57
    .line 58
    if-nez v1, :cond_2

    .line 59
    .line 60
    new-instance v1, Lz00;

    .line 61
    .line 62
    invoke-direct {v1, p1}, Lz00;-><init>(Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    :cond_2
    invoke-interface {v0, p1, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 66
    .line 67
    .line 68
    :cond_3
    monitor-exit p0

    .line 69
    return-object v1

    .line 70
    :goto_1
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 71
    throw p1

    .line 72
    :catchall_0
    move-exception p1

    .line 73
    goto :goto_1
.end method

.method public final l(ILjava/lang/String;)V
    .locals 3

    .line 1
    sget-object p0, Lox1;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 2
    .line 3
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p1

    .line 7
    check-cast p1, [Lmx1;

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    const/4 v1, 0x0

    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    array-length v2, p1

    .line 14
    if-lez v2, :cond_0

    .line 15
    .line 16
    aget-object p0, p1, v0

    .line 17
    .line 18
    throw v1

    .line 19
    :cond_0
    :try_start_0
    invoke-static {p2}, Ljava/lang/System;->load(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, [Lmx1;

    .line 27
    .line 28
    if-eqz p0, :cond_1

    .line 29
    .line 30
    array-length p1, p0

    .line 31
    if-lez p1, :cond_1

    .line 32
    .line 33
    aget-object p0, p0, v0

    .line 34
    .line 35
    throw v1

    .line 36
    :cond_1
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    :try_start_1
    throw p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 39
    :catchall_1
    move-exception p0

    .line 40
    sget-object p1, Lox1;->a:Ljava/util/concurrent/atomic/AtomicReference;

    .line 41
    .line 42
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicReference;->get()Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, [Lmx1;

    .line 47
    .line 48
    if-eqz p1, :cond_2

    .line 49
    .line 50
    array-length p2, p1

    .line 51
    if-lez p2, :cond_2

    .line 52
    .line 53
    aget-object p0, p1, v0

    .line 54
    .line 55
    throw v1

    .line 56
    :cond_2
    throw p0
.end method

.method public final o(Lhi2;)Lur2;
    .locals 2

    .line 1
    new-instance p0, Lmy0;

    .line 2
    .line 3
    iget-object v0, p1, Lhi2;->X:Ljava/lang/Object;

    .line 4
    .line 5
    check-cast v0, Landroid/content/Context;

    .line 6
    .line 7
    iget-object v1, p1, Lhi2;->Y:Ljava/lang/Object;

    .line 8
    .line 9
    check-cast v1, Ljava/lang/String;

    .line 10
    .line 11
    iget-object p1, p1, Lhi2;->Z:Ljava/lang/Object;

    .line 12
    .line 13
    check-cast p1, Lk4;

    .line 14
    .line 15
    invoke-direct {p0, v0, v1, p1}, Lmy0;-><init>(Landroid/content/Context;Ljava/lang/String;Lk4;)V

    .line 16
    .line 17
    .line 18
    return-object p0
.end method

.method public final p(Ljava/lang/Object;)I
    .locals 0

    .line 1
    check-cast p1, Lu10;

    .line 2
    .line 3
    invoke-interface {p1}, Lu10;->d0()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public final zza()Ljava/lang/Object;
    .locals 0

    .line 1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/IllegalStateException;-><init>()V

    .line 4
    .line 5
    .line 6
    throw p0
.end method
