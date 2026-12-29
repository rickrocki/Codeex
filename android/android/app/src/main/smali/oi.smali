.class public final Loi;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lni;

.field public final b:Landroid/hardware/biometrics/BiometricManager;

.field public final c:Lhw1;


# direct methods
.method public constructor <init>(Lni;)V
    .locals 3

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Loi;->a:Lni;

    .line 5
    .line 6
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    const/16 v2, 0x1d

    .line 10
    .line 11
    if-lt v0, v2, :cond_0

    .line 12
    .line 13
    iget-object p1, p1, Lni;->W:Landroid/content/Context;

    .line 14
    .line 15
    invoke-static {p1}, Lli;->b(Landroid/content/Context;)Landroid/hardware/biometrics/BiometricManager;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    move-object p1, v1

    .line 21
    :goto_0
    iput-object p1, p0, Loi;->b:Landroid/hardware/biometrics/BiometricManager;

    .line 22
    .line 23
    if-gt v0, v2, :cond_1

    .line 24
    .line 25
    new-instance v1, Lhw1;

    .line 26
    .line 27
    const/16 p1, 0xe

    .line 28
    .line 29
    invoke-direct {v1, p1}, Lhw1;-><init>(B)V

    .line 30
    .line 31
    .line 32
    :cond_1
    iput-object v1, p0, Loi;->c:Lhw1;

    .line 33
    .line 34
    return-void
.end method


# virtual methods
.method public final a(I)I
    .locals 11

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const-string v1, "Failure in canAuthenticate(). BiometricManager was null."

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const-string v3, "BiometricManager"

    .line 7
    .line 8
    const/16 v4, 0x1e

    .line 9
    .line 10
    if-lt v0, v4, :cond_1

    .line 11
    .line 12
    iget-object p0, p0, Loi;->b:Landroid/hardware/biometrics/BiometricManager;

    .line 13
    .line 14
    if-nez p0, :cond_0

    .line 15
    .line 16
    invoke-static {v3, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 17
    .line 18
    .line 19
    return v2

    .line 20
    :cond_0
    invoke-static {p0, p1}, Lmi;->a(Landroid/hardware/biometrics/BiometricManager;I)I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    return p0

    .line 25
    :cond_1
    invoke-static {p1}, Liv3;->c(I)Z

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    if-nez v5, :cond_2

    .line 30
    .line 31
    const/4 p0, -0x2

    .line 32
    return p0

    .line 33
    :cond_2
    const/16 v5, 0xc

    .line 34
    .line 35
    if-eqz p1, :cond_16

    .line 36
    .line 37
    iget-object v6, p0, Loi;->a:Lni;

    .line 38
    .line 39
    iget-object v7, v6, Lni;->W:Landroid/content/Context;

    .line 40
    .line 41
    invoke-static {v7}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 42
    .line 43
    .line 44
    move-result-object v8

    .line 45
    if-eqz v8, :cond_16

    .line 46
    .line 47
    invoke-static {p1}, Liv3;->b(I)Z

    .line 48
    .line 49
    .line 50
    move-result v8

    .line 51
    const/4 v9, 0x0

    .line 52
    if-eqz v8, :cond_5

    .line 53
    .line 54
    invoke-static {v7}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    if-nez p0, :cond_3

    .line 59
    .line 60
    move p0, v9

    .line 61
    goto :goto_0

    .line 62
    :cond_3
    invoke-static {p0}, Lyj1;->b(Landroid/app/KeyguardManager;)Z

    .line 63
    .line 64
    .line 65
    move-result p0

    .line 66
    :goto_0
    if-eqz p0, :cond_4

    .line 67
    .line 68
    return v9

    .line 69
    :cond_4
    const/16 p0, 0xb

    .line 70
    .line 71
    return p0

    .line 72
    :cond_5
    const/16 v8, 0x1d

    .line 73
    .line 74
    const/4 v10, -0x1

    .line 75
    if-ne v0, v8, :cond_10

    .line 76
    .line 77
    const/16 v0, 0xff

    .line 78
    .line 79
    and-int/2addr p1, v0

    .line 80
    if-ne p1, v0, :cond_7

    .line 81
    .line 82
    iget-object p0, p0, Loi;->b:Landroid/hardware/biometrics/BiometricManager;

    .line 83
    .line 84
    if-nez p0, :cond_6

    .line 85
    .line 86
    invoke-static {v3, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 87
    .line 88
    .line 89
    return v2

    .line 90
    :cond_6
    invoke-static {p0}, Lli;->a(Landroid/hardware/biometrics/BiometricManager;)I

    .line 91
    .line 92
    .line 93
    move-result p0

    .line 94
    return p0

    .line 95
    :cond_7
    invoke-static {}, Lli;->c()Ljava/lang/reflect/Method;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    if-eqz p1, :cond_9

    .line 100
    .line 101
    invoke-static {}, Lzy3;->a()Lri;

    .line 102
    .line 103
    .line 104
    move-result-object v0

    .line 105
    invoke-static {v0}, Lzy3;->c(Lri;)Landroid/hardware/biometrics/BiometricPrompt$CryptoObject;

    .line 106
    .line 107
    .line 108
    move-result-object v0

    .line 109
    if-eqz v0, :cond_9

    .line 110
    .line 111
    :try_start_0
    iget-object v5, p0, Loi;->b:Landroid/hardware/biometrics/BiometricManager;

    .line 112
    .line 113
    filled-new-array {v0}, [Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    move-result-object v0

    .line 117
    invoke-virtual {p1, v5, v0}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 118
    .line 119
    .line 120
    move-result-object p1

    .line 121
    instance-of v0, p1, Ljava/lang/Integer;

    .line 122
    .line 123
    if-eqz v0, :cond_8

    .line 124
    .line 125
    check-cast p1, Ljava/lang/Integer;

    .line 126
    .line 127
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 128
    .line 129
    .line 130
    move-result p0

    .line 131
    return p0

    .line 132
    :cond_8
    const-string p1, "Invalid return type for canAuthenticate(CryptoObject)."

    .line 133
    .line 134
    invoke-static {v3, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_0

    .line 135
    .line 136
    .line 137
    goto :goto_2

    .line 138
    :catch_0
    move-exception p1

    .line 139
    goto :goto_1

    .line 140
    :catch_1
    move-exception p1

    .line 141
    goto :goto_1

    .line 142
    :catch_2
    move-exception p1

    .line 143
    :goto_1
    const-string v0, "Failed to invoke canAuthenticate(CryptoObject)."

    .line 144
    .line 145
    invoke-static {v3, v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 146
    .line 147
    .line 148
    :cond_9
    :goto_2
    iget-object p1, p0, Loi;->b:Landroid/hardware/biometrics/BiometricManager;

    .line 149
    .line 150
    if-nez p1, :cond_a

    .line 151
    .line 152
    invoke-static {v3, v1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 153
    .line 154
    .line 155
    goto :goto_3

    .line 156
    :cond_a
    invoke-static {p1}, Lli;->a(Landroid/hardware/biometrics/BiometricManager;)I

    .line 157
    .line 158
    .line 159
    move-result v2

    .line 160
    :goto_3
    sget-object p1, Landroid/os/Build;->MODEL:Ljava/lang/String;

    .line 161
    .line 162
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 163
    .line 164
    if-ge v0, v4, :cond_b

    .line 165
    .line 166
    if-eqz p1, :cond_b

    .line 167
    .line 168
    invoke-virtual {v7}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 169
    .line 170
    .line 171
    move-result-object v0

    .line 172
    const/high16 v1, 0x7f030000

    .line 173
    .line 174
    invoke-virtual {v0, v1}, Landroid/content/res/Resources;->getStringArray(I)[Ljava/lang/String;

    .line 175
    .line 176
    .line 177
    move-result-object v0

    .line 178
    array-length v1, v0

    .line 179
    move v3, v9

    .line 180
    :goto_4
    if-ge v3, v1, :cond_b

    .line 181
    .line 182
    aget-object v4, v0, v3

    .line 183
    .line 184
    invoke-virtual {p1, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 185
    .line 186
    .line 187
    move-result v4

    .line 188
    if-nez v4, :cond_f

    .line 189
    .line 190
    add-int/lit8 v3, v3, 0x1

    .line 191
    .line 192
    goto :goto_4

    .line 193
    :cond_b
    if-nez v2, :cond_f

    .line 194
    .line 195
    iget-object p1, v6, Lni;->W:Landroid/content/Context;

    .line 196
    .line 197
    invoke-static {p1}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 198
    .line 199
    .line 200
    move-result-object p1

    .line 201
    if-nez p1, :cond_c

    .line 202
    .line 203
    move p1, v9

    .line 204
    goto :goto_5

    .line 205
    :cond_c
    invoke-static {p1}, Lyj1;->b(Landroid/app/KeyguardManager;)Z

    .line 206
    .line 207
    .line 208
    move-result p1

    .line 209
    :goto_5
    if-nez p1, :cond_d

    .line 210
    .line 211
    invoke-virtual {p0}, Loi;->b()I

    .line 212
    .line 213
    .line 214
    move-result v9

    .line 215
    goto :goto_6

    .line 216
    :cond_d
    invoke-virtual {p0}, Loi;->b()I

    .line 217
    .line 218
    .line 219
    move-result p0

    .line 220
    if-eqz p0, :cond_e

    .line 221
    .line 222
    move v9, v10

    .line 223
    :cond_e
    :goto_6
    move v2, v9

    .line 224
    :cond_f
    return v2

    .line 225
    :cond_10
    const/16 p1, 0x1c

    .line 226
    .line 227
    if-ne v0, p1, :cond_15

    .line 228
    .line 229
    if-eqz v7, :cond_14

    .line 230
    .line 231
    invoke-virtual {v7}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 232
    .line 233
    .line 234
    move-result-object p1

    .line 235
    if-eqz p1, :cond_14

    .line 236
    .line 237
    invoke-virtual {v7}, Landroid/content/Context;->getPackageManager()Landroid/content/pm/PackageManager;

    .line 238
    .line 239
    .line 240
    move-result-object p1

    .line 241
    invoke-static {p1}, Lh12;->a(Landroid/content/pm/PackageManager;)Z

    .line 242
    .line 243
    .line 244
    move-result p1

    .line 245
    if-eqz p1, :cond_14

    .line 246
    .line 247
    iget-object p1, v6, Lni;->W:Landroid/content/Context;

    .line 248
    .line 249
    invoke-static {p1}, Lyj1;->a(Landroid/content/Context;)Landroid/app/KeyguardManager;

    .line 250
    .line 251
    .line 252
    move-result-object p1

    .line 253
    if-nez p1, :cond_11

    .line 254
    .line 255
    move p1, v9

    .line 256
    goto :goto_7

    .line 257
    :cond_11
    invoke-static {p1}, Lyj1;->b(Landroid/app/KeyguardManager;)Z

    .line 258
    .line 259
    .line 260
    move-result p1

    .line 261
    :goto_7
    if-nez p1, :cond_12

    .line 262
    .line 263
    invoke-virtual {p0}, Loi;->b()I

    .line 264
    .line 265
    .line 266
    move-result p0

    .line 267
    return p0

    .line 268
    :cond_12
    invoke-virtual {p0}, Loi;->b()I

    .line 269
    .line 270
    .line 271
    move-result p0

    .line 272
    if-nez p0, :cond_13

    .line 273
    .line 274
    return v9

    .line 275
    :cond_13
    return v10

    .line 276
    :cond_14
    return v5

    .line 277
    :cond_15
    invoke-virtual {p0}, Loi;->b()I

    .line 278
    .line 279
    .line 280
    move-result p0

    .line 281
    return p0

    .line 282
    :cond_16
    return v5
.end method

.method public final b()I
    .locals 1

    .line 1
    iget-object p0, p0, Loi;->c:Lhw1;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    const-string p0, "BiometricManager"

    .line 6
    .line 7
    const-string v0, "Failure in canAuthenticate(). FingerprintManager was null."

    .line 8
    .line 9
    invoke-static {p0, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    const/4 p0, 0x1

    .line 13
    return p0

    .line 14
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    const/16 p0, 0xc

    .line 18
    .line 19
    return p0
.end method
