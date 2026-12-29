.class public abstract Lvm3;
.super Lfl3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final zzb:Ljava/util/Map;


# instance fields
.field protected zzc:Lgq3;

.field private zzd:I


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lvm3;->zzb:Ljava/util/Map;

    .line 7
    .line 8
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x0

    .line 5
    iput v0, p0, Lfl3;->zza:I

    .line 6
    .line 7
    const/4 v0, -0x1

    .line 8
    iput v0, p0, Lvm3;->zzd:I

    .line 9
    .line 10
    sget-object v0, Lgq3;->e:Lgq3;

    .line 11
    .line 12
    iput-object v0, p0, Lvm3;->zzc:Lgq3;

    .line 13
    .line 14
    return-void
.end method

.method public static a(Ljava/lang/Class;)Lvm3;
    .locals 4

    .line 1
    sget-object v0, Lvm3;->zzb:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    check-cast v1, Lvm3;

    .line 8
    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    :try_start_0
    invoke-virtual {p0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {p0}, Ljava/lang/Class;->getClassLoader()Ljava/lang/ClassLoader;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    const/4 v3, 0x1

    .line 20
    invoke-static {v1, v3, v2}, Ljava/lang/Class;->forName(Ljava/lang/String;ZLjava/lang/ClassLoader;)Ljava/lang/Class;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_0

    .line 21
    .line 22
    .line 23
    invoke-interface {v0, p0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v1

    .line 27
    check-cast v1, Lvm3;

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :catch_0
    move-exception p0

    .line 31
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 32
    .line 33
    const-string v1, "Class initialization cannot fail."

    .line 34
    .line 35
    invoke-direct {v0, v1, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    throw v0

    .line 39
    :cond_0
    :goto_0
    if-nez v1, :cond_2

    .line 40
    .line 41
    :try_start_1
    sget-object v1, Lvq3;->a:Lsun/misc/Unsafe;

    .line 42
    .line 43
    invoke-virtual {v1, p0}, Lsun/misc/Unsafe;->allocateInstance(Ljava/lang/Class;)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v1
    :try_end_1
    .catch Ljava/lang/InstantiationException; {:try_start_1 .. :try_end_1} :catch_1

    .line 47
    check-cast v1, Lvm3;

    .line 48
    .line 49
    const/4 v2, 0x6

    .line 50
    invoke-virtual {v1, v2}, Lvm3;->h(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v1

    .line 54
    check-cast v1, Lvm3;

    .line 55
    .line 56
    if-eqz v1, :cond_1

    .line 57
    .line 58
    invoke-interface {v0, p0, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 59
    .line 60
    .line 61
    return-object v1

    .line 62
    :cond_1
    new-instance p0, Ljava/lang/IllegalStateException;

    .line 63
    .line 64
    invoke-direct {p0}, Ljava/lang/IllegalStateException;-><init>()V

    .line 65
    .line 66
    .line 67
    throw p0

    .line 68
    :catch_1
    move-exception p0

    .line 69
    new-instance v0, Ljava/lang/IllegalStateException;

    .line 70
    .line 71
    invoke-direct {v0, p0}, Ljava/lang/IllegalStateException;-><init>(Ljava/lang/Throwable;)V

    .line 72
    .line 73
    .line 74
    throw v0

    .line 75
    :cond_2
    return-object v1
.end method

.method public static varargs c(Ljava/lang/reflect/Method;Lvm3;[Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    invoke-virtual {p0, p1, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 3
    .line 4
    .line 5
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_0

    .line 6
    return-object p0

    .line 7
    :catch_0
    move-exception p0

    .line 8
    invoke-virtual {p0}, Ljava/lang/reflect/InvocationTargetException;->getCause()Ljava/lang/Throwable;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    instance-of p1, p0, Ljava/lang/RuntimeException;

    .line 13
    .line 14
    if-nez p1, :cond_1

    .line 15
    .line 16
    instance-of p1, p0, Ljava/lang/Error;

    .line 17
    .line 18
    if-nez p1, :cond_0

    .line 19
    .line 20
    const-string p1, "Unexpected exception thrown by generated accessor method."

    .line 21
    .line 22
    invoke-static {p1, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 23
    .line 24
    .line 25
    return-object v0

    .line 26
    :cond_0
    check-cast p0, Ljava/lang/Error;

    .line 27
    .line 28
    throw p0

    .line 29
    :cond_1
    check-cast p0, Ljava/lang/RuntimeException;

    .line 30
    .line 31
    throw p0

    .line 32
    :catch_1
    move-exception p0

    .line 33
    const-string p1, "Couldn\'t use Java reflection to implement protocol message reflection."

    .line 34
    .line 35
    invoke-static {p1, p0}, Lp42;->i(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 36
    .line 37
    .line 38
    return-object v0
.end method

.method public static e(Lhr3;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lvm3;->d()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lvm3;->zzb:Ljava/util/Map;

    .line 5
    .line 6
    const-class v1, Lhr3;

    .line 7
    .line 8
    invoke-interface {v0, v1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final b()Lvm3;
    .locals 1

    .line 1
    const/4 v0, 0x4

    .line 2
    invoke-virtual {p0, v0}, Lvm3;->h(I)Ljava/lang/Object;

    .line 3
    .line 4
    .line 5
    move-result-object p0

    .line 6
    check-cast p0, Lvm3;

    .line 7
    .line 8
    return-object p0
.end method

.method public final d()V
    .locals 2

    .line 1
    iget v0, p0, Lvm3;->zzd:I

    .line 2
    .line 3
    const v1, 0x7fffffff

    .line 4
    .line 5
    .line 6
    and-int/2addr v0, v1

    .line 7
    iput v0, p0, Lvm3;->zzd:I

    .line 8
    .line 9
    return-void
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 13

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    const/4 v1, 0x0

    .line 6
    if-eqz p1, :cond_1

    .line 7
    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    if-eq v2, v3, :cond_2

    .line 17
    .line 18
    :cond_1
    return v1

    .line 19
    :cond_2
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    sget-object v3, Ldp3;->c:Ldp3;

    .line 24
    .line 25
    invoke-virtual {v3, v2}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    check-cast p1, Lvm3;

    .line 30
    .line 31
    iget-object v3, v2, Lvo3;->j:Liq3;

    .line 32
    .line 33
    iget-object v4, v2, Lvo3;->a:[I

    .line 34
    .line 35
    array-length v5, v4

    .line 36
    move v6, v1

    .line 37
    :goto_0
    if-ge v6, v5, :cond_4

    .line 38
    .line 39
    invoke-virtual {v2, v6}, Lvo3;->p(I)I

    .line 40
    .line 41
    .line 42
    move-result v7

    .line 43
    const v8, 0xfffff

    .line 44
    .line 45
    .line 46
    and-int v9, v7, v8

    .line 47
    .line 48
    invoke-static {v7}, Lvo3;->o(I)I

    .line 49
    .line 50
    .line 51
    move-result v7

    .line 52
    int-to-long v9, v9

    .line 53
    packed-switch v7, :pswitch_data_0

    .line 54
    .line 55
    .line 56
    goto/16 :goto_2

    .line 57
    .line 58
    :pswitch_0
    add-int/lit8 v7, v6, 0x2

    .line 59
    .line 60
    aget v7, v4, v7

    .line 61
    .line 62
    and-int/2addr v7, v8

    .line 63
    int-to-long v7, v7

    .line 64
    invoke-static {p0, v7, v8}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 65
    .line 66
    .line 67
    move-result v11

    .line 68
    invoke-static {p1, v7, v8}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 69
    .line 70
    .line 71
    move-result v7

    .line 72
    if-ne v11, v7, :cond_5

    .line 73
    .line 74
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 75
    .line 76
    .line 77
    move-result-object v7

    .line 78
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 79
    .line 80
    .line 81
    move-result-object v8

    .line 82
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v7

    .line 86
    if-nez v7, :cond_3

    .line 87
    .line 88
    goto/16 :goto_3

    .line 89
    .line 90
    :pswitch_1
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object v7

    .line 94
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 95
    .line 96
    .line 97
    move-result-object v8

    .line 98
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 99
    .line 100
    .line 101
    move-result v7

    .line 102
    goto :goto_1

    .line 103
    :pswitch_2
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    move-result-object v7

    .line 107
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v8

    .line 111
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 112
    .line 113
    .line 114
    move-result v7

    .line 115
    :goto_1
    if-nez v7, :cond_3

    .line 116
    .line 117
    goto/16 :goto_3

    .line 118
    .line 119
    :pswitch_3
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 120
    .line 121
    .line 122
    move-result v7

    .line 123
    if-eqz v7, :cond_5

    .line 124
    .line 125
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 126
    .line 127
    .line 128
    move-result-object v7

    .line 129
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 130
    .line 131
    .line 132
    move-result-object v8

    .line 133
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 134
    .line 135
    .line 136
    move-result v7

    .line 137
    if-eqz v7, :cond_5

    .line 138
    .line 139
    goto/16 :goto_2

    .line 140
    .line 141
    :pswitch_4
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 142
    .line 143
    .line 144
    move-result v7

    .line 145
    if-eqz v7, :cond_5

    .line 146
    .line 147
    invoke-static {p0, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 148
    .line 149
    .line 150
    move-result-wide v7

    .line 151
    invoke-static {p1, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 152
    .line 153
    .line 154
    move-result-wide v9

    .line 155
    cmp-long v7, v7, v9

    .line 156
    .line 157
    if-nez v7, :cond_5

    .line 158
    .line 159
    goto/16 :goto_2

    .line 160
    .line 161
    :pswitch_5
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 162
    .line 163
    .line 164
    move-result v7

    .line 165
    if-eqz v7, :cond_5

    .line 166
    .line 167
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 168
    .line 169
    .line 170
    move-result v7

    .line 171
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 172
    .line 173
    .line 174
    move-result v8

    .line 175
    if-ne v7, v8, :cond_5

    .line 176
    .line 177
    goto/16 :goto_2

    .line 178
    .line 179
    :pswitch_6
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 180
    .line 181
    .line 182
    move-result v7

    .line 183
    if-eqz v7, :cond_5

    .line 184
    .line 185
    invoke-static {p0, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 186
    .line 187
    .line 188
    move-result-wide v7

    .line 189
    invoke-static {p1, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 190
    .line 191
    .line 192
    move-result-wide v9

    .line 193
    cmp-long v7, v7, v9

    .line 194
    .line 195
    if-nez v7, :cond_5

    .line 196
    .line 197
    goto/16 :goto_2

    .line 198
    .line 199
    :pswitch_7
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 200
    .line 201
    .line 202
    move-result v7

    .line 203
    if-eqz v7, :cond_5

    .line 204
    .line 205
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 206
    .line 207
    .line 208
    move-result v7

    .line 209
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 210
    .line 211
    .line 212
    move-result v8

    .line 213
    if-ne v7, v8, :cond_5

    .line 214
    .line 215
    goto/16 :goto_2

    .line 216
    .line 217
    :pswitch_8
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 218
    .line 219
    .line 220
    move-result v7

    .line 221
    if-eqz v7, :cond_5

    .line 222
    .line 223
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 224
    .line 225
    .line 226
    move-result v7

    .line 227
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 228
    .line 229
    .line 230
    move-result v8

    .line 231
    if-ne v7, v8, :cond_5

    .line 232
    .line 233
    goto/16 :goto_2

    .line 234
    .line 235
    :pswitch_9
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 236
    .line 237
    .line 238
    move-result v7

    .line 239
    if-eqz v7, :cond_5

    .line 240
    .line 241
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 242
    .line 243
    .line 244
    move-result v7

    .line 245
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 246
    .line 247
    .line 248
    move-result v8

    .line 249
    if-ne v7, v8, :cond_5

    .line 250
    .line 251
    goto/16 :goto_2

    .line 252
    .line 253
    :pswitch_a
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 254
    .line 255
    .line 256
    move-result v7

    .line 257
    if-eqz v7, :cond_5

    .line 258
    .line 259
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 260
    .line 261
    .line 262
    move-result-object v7

    .line 263
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 264
    .line 265
    .line 266
    move-result-object v8

    .line 267
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 268
    .line 269
    .line 270
    move-result v7

    .line 271
    if-eqz v7, :cond_5

    .line 272
    .line 273
    goto/16 :goto_2

    .line 274
    .line 275
    :pswitch_b
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 276
    .line 277
    .line 278
    move-result v7

    .line 279
    if-eqz v7, :cond_5

    .line 280
    .line 281
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 282
    .line 283
    .line 284
    move-result-object v7

    .line 285
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 286
    .line 287
    .line 288
    move-result-object v8

    .line 289
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 290
    .line 291
    .line 292
    move-result v7

    .line 293
    if-eqz v7, :cond_5

    .line 294
    .line 295
    goto/16 :goto_2

    .line 296
    .line 297
    :pswitch_c
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 298
    .line 299
    .line 300
    move-result v7

    .line 301
    if-eqz v7, :cond_5

    .line 302
    .line 303
    invoke-static {p0, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 304
    .line 305
    .line 306
    move-result-object v7

    .line 307
    invoke-static {p1, v9, v10}, Lvq3;->c(Ljava/lang/Object;J)Ljava/lang/Object;

    .line 308
    .line 309
    .line 310
    move-result-object v8

    .line 311
    invoke-static {v7, v8}, Llp3;->a(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 312
    .line 313
    .line 314
    move-result v7

    .line 315
    if-eqz v7, :cond_5

    .line 316
    .line 317
    goto/16 :goto_2

    .line 318
    .line 319
    :pswitch_d
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 320
    .line 321
    .line 322
    move-result v7

    .line 323
    if-eqz v7, :cond_5

    .line 324
    .line 325
    sget-object v7, Lvq3;->c:Lc23;

    .line 326
    .line 327
    invoke-virtual {v7, p0, v9, v10}, Lc23;->o(Ljava/lang/Object;J)Z

    .line 328
    .line 329
    .line 330
    move-result v8

    .line 331
    invoke-virtual {v7, p1, v9, v10}, Lc23;->o(Ljava/lang/Object;J)Z

    .line 332
    .line 333
    .line 334
    move-result v7

    .line 335
    if-ne v8, v7, :cond_5

    .line 336
    .line 337
    goto/16 :goto_2

    .line 338
    .line 339
    :pswitch_e
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 340
    .line 341
    .line 342
    move-result v7

    .line 343
    if-eqz v7, :cond_5

    .line 344
    .line 345
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 346
    .line 347
    .line 348
    move-result v7

    .line 349
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 350
    .line 351
    .line 352
    move-result v8

    .line 353
    if-ne v7, v8, :cond_5

    .line 354
    .line 355
    goto/16 :goto_2

    .line 356
    .line 357
    :pswitch_f
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 358
    .line 359
    .line 360
    move-result v7

    .line 361
    if-eqz v7, :cond_5

    .line 362
    .line 363
    invoke-static {p0, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 364
    .line 365
    .line 366
    move-result-wide v7

    .line 367
    invoke-static {p1, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 368
    .line 369
    .line 370
    move-result-wide v9

    .line 371
    cmp-long v7, v7, v9

    .line 372
    .line 373
    if-nez v7, :cond_5

    .line 374
    .line 375
    goto/16 :goto_2

    .line 376
    .line 377
    :pswitch_10
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 378
    .line 379
    .line 380
    move-result v7

    .line 381
    if-eqz v7, :cond_5

    .line 382
    .line 383
    invoke-static {p0, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 384
    .line 385
    .line 386
    move-result v7

    .line 387
    invoke-static {p1, v9, v10}, Lvq3;->a(Ljava/lang/Object;J)I

    .line 388
    .line 389
    .line 390
    move-result v8

    .line 391
    if-ne v7, v8, :cond_5

    .line 392
    .line 393
    goto :goto_2

    .line 394
    :pswitch_11
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 395
    .line 396
    .line 397
    move-result v7

    .line 398
    if-eqz v7, :cond_5

    .line 399
    .line 400
    invoke-static {p0, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 401
    .line 402
    .line 403
    move-result-wide v7

    .line 404
    invoke-static {p1, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 405
    .line 406
    .line 407
    move-result-wide v9

    .line 408
    cmp-long v7, v7, v9

    .line 409
    .line 410
    if-nez v7, :cond_5

    .line 411
    .line 412
    goto :goto_2

    .line 413
    :pswitch_12
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 414
    .line 415
    .line 416
    move-result v7

    .line 417
    if-eqz v7, :cond_5

    .line 418
    .line 419
    invoke-static {p0, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 420
    .line 421
    .line 422
    move-result-wide v7

    .line 423
    invoke-static {p1, v9, v10}, Lvq3;->b(Ljava/lang/Object;J)J

    .line 424
    .line 425
    .line 426
    move-result-wide v9

    .line 427
    cmp-long v7, v7, v9

    .line 428
    .line 429
    if-nez v7, :cond_5

    .line 430
    .line 431
    goto :goto_2

    .line 432
    :pswitch_13
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 433
    .line 434
    .line 435
    move-result v7

    .line 436
    if-eqz v7, :cond_5

    .line 437
    .line 438
    sget-object v7, Lvq3;->c:Lc23;

    .line 439
    .line 440
    invoke-virtual {v7, p0, v9, v10}, Lc23;->k(Ljava/lang/Object;J)F

    .line 441
    .line 442
    .line 443
    move-result v8

    .line 444
    invoke-static {v8}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 445
    .line 446
    .line 447
    move-result v8

    .line 448
    invoke-virtual {v7, p1, v9, v10}, Lc23;->k(Ljava/lang/Object;J)F

    .line 449
    .line 450
    .line 451
    move-result v7

    .line 452
    invoke-static {v7}, Ljava/lang/Float;->floatToIntBits(F)I

    .line 453
    .line 454
    .line 455
    move-result v7

    .line 456
    if-ne v8, v7, :cond_5

    .line 457
    .line 458
    goto :goto_2

    .line 459
    :pswitch_14
    invoke-virtual {v2, p0, p1, v6}, Lvo3;->a(Lvm3;Lvm3;I)Z

    .line 460
    .line 461
    .line 462
    move-result v7

    .line 463
    if-eqz v7, :cond_5

    .line 464
    .line 465
    sget-object v7, Lvq3;->c:Lc23;

    .line 466
    .line 467
    invoke-virtual {v7, p0, v9, v10}, Lc23;->j(Ljava/lang/Object;J)D

    .line 468
    .line 469
    .line 470
    move-result-wide v11

    .line 471
    invoke-static {v11, v12}, Ljava/lang/Double;->doubleToLongBits(D)J

    .line 472
    .line 473
    .line 474
    move-result-wide v11

    .line 475
    invoke-virtual {v7, p1, v9, v10}, Lc23;->j(Ljava/lang/Object;J)D

    .line 476
    .line 477
    .line 478
    move-result-wide v7

    .line 479
    invoke-static {v7, v8}, Ljava/lang/Double;->doubleToLongBits(D)J

    .line 480
    .line 481
    .line 482
    move-result-wide v7

    .line 483
    cmp-long v7, v11, v7

    .line 484
    .line 485
    if-nez v7, :cond_5

    .line 486
    .line 487
    :cond_3
    :goto_2
    add-int/lit8 v6, v6, 0x3

    .line 488
    .line 489
    goto/16 :goto_0

    .line 490
    .line 491
    :cond_4
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 492
    .line 493
    .line 494
    iget-object p0, p0, Lvm3;->zzc:Lgq3;

    .line 495
    .line 496
    iget-object p1, p1, Lvm3;->zzc:Lgq3;

    .line 497
    .line 498
    invoke-virtual {p0, p1}, Lgq3;->equals(Ljava/lang/Object;)Z

    .line 499
    .line 500
    .line 501
    move-result p0

    .line 502
    if-nez p0, :cond_6

    .line 503
    .line 504
    :cond_5
    :goto_3
    move v0, v1

    .line 505
    :cond_6
    return v0

    .line 506
    nop

    .line 507
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_14
        :pswitch_13
        :pswitch_12
        :pswitch_11
        :pswitch_10
        :pswitch_f
        :pswitch_e
        :pswitch_d
        :pswitch_c
        :pswitch_b
        :pswitch_a
        :pswitch_9
        :pswitch_8
        :pswitch_7
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_2
        :pswitch_1
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
        :pswitch_0
    .end packed-switch
.end method

.method public final f()V
    .locals 2

    .line 1
    iget v0, p0, Lvm3;->zzd:I

    .line 2
    .line 3
    const/high16 v1, -0x80000000

    .line 4
    .line 5
    and-int/2addr v0, v1

    .line 6
    const v1, 0x7fffffff

    .line 7
    .line 8
    .line 9
    or-int/2addr v0, v1

    .line 10
    iput v0, p0, Lvm3;->zzd:I

    .line 11
    .line 12
    return-void
.end method

.method public final g()Z
    .locals 1

    .line 1
    iget p0, p0, Lvm3;->zzd:I

    .line 2
    .line 3
    const/high16 v0, -0x80000000

    .line 4
    .line 5
    and-int/2addr p0, v0

    .line 6
    if-eqz p0, :cond_0

    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    return p0

    .line 10
    :cond_0
    const/4 p0, 0x0

    .line 11
    return p0
.end method

.method public abstract h(I)Ljava/lang/Object;
.end method

.method public final hashCode()I
    .locals 2

    .line 1
    invoke-virtual {p0}, Lvm3;->g()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    iget v0, p0, Lfl3;->zza:I

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    sget-object v0, Ldp3;->c:Ldp3;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v0, v1}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0, p0}, Lvo3;->e(Lvm3;)I

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    iput v0, p0, Lfl3;->zza:I

    .line 26
    .line 27
    :cond_0
    return v0

    .line 28
    :cond_1
    sget-object v0, Ldp3;->c:Ldp3;

    .line 29
    .line 30
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-virtual {v0, v1}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    invoke-virtual {v0, p0}, Lvo3;->e(Lvm3;)I

    .line 39
    .line 40
    .line 41
    move-result p0

    .line 42
    return p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 3

    .line 1
    invoke-super {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    sget-object v1, Lso3;->a:[C

    .line 6
    .line 7
    new-instance v1, Ljava/lang/StringBuilder;

    .line 8
    .line 9
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 10
    .line 11
    .line 12
    const-string v2, "# "

    .line 13
    .line 14
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 15
    .line 16
    .line 17
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 18
    .line 19
    .line 20
    const/4 v0, 0x0

    .line 21
    invoke-static {p0, v1, v0}, Lso3;->c(Lvm3;Ljava/lang/StringBuilder;I)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    return-object p0
.end method
