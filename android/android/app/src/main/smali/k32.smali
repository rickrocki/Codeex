.class public final synthetic Lk32;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcl1;


# direct methods
.method public synthetic constructor <init>(Lcl1;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lk32;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lk32;->X:Lcl1;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 5

    .line 1
    iget-byte v0, p0, Lk32;->W:B

    .line 2
    .line 3
    const-class v1, Lm32;

    .line 4
    .line 5
    const-class v2, Ll32;

    .line 6
    .line 7
    const-class v3, Lsq1;

    .line 8
    .line 9
    const/4 v4, 0x0

    .line 10
    iget-object p0, p0, Lk32;->X:Lcl1;

    .line 11
    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    new-instance v0, Ll01;

    .line 16
    .line 17
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 18
    .line 19
    check-cast p0, Lcl1;

    .line 20
    .line 21
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 22
    .line 23
    check-cast v1, Lhw1;

    .line 24
    .line 25
    iget-object v2, p0, Lcl1;->c0:Ljava/lang/Object;

    .line 26
    .line 27
    check-cast v2, Ll32;

    .line 28
    .line 29
    iget-object p0, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 30
    .line 31
    check-cast p0, Liw1;

    .line 32
    .line 33
    invoke-direct {v0, v1, v2, p0}, Ll01;-><init>(Lhw1;Ll32;Liw1;)V

    .line 34
    .line 35
    .line 36
    return-object v0

    .line 37
    :pswitch_0
    new-instance v0, Liw1;

    .line 38
    .line 39
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p0, Lcl1;

    .line 42
    .line 43
    iget-object p0, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 44
    .line 45
    check-cast p0, Ll32;

    .line 46
    .line 47
    const/16 v1, 0x14

    .line 48
    .line 49
    invoke-direct {v0, v1}, Liw1;-><init>(B)V

    .line 50
    .line 51
    .line 52
    iget v1, p0, Ll32;->b:I

    .line 53
    .line 54
    if-lez v1, :cond_1

    .line 55
    .line 56
    iget p0, p0, Ll32;->c:I

    .line 57
    .line 58
    if-lt p0, v1, :cond_0

    .line 59
    .line 60
    new-instance p0, Ljava/util/concurrent/Semaphore;

    .line 61
    .line 62
    const/4 v1, 0x1

    .line 63
    invoke-direct {p0, v1}, Ljava/util/concurrent/Semaphore;-><init>(I)V

    .line 64
    .line 65
    .line 66
    move-object v4, v0

    .line 67
    goto :goto_0

    .line 68
    :cond_0
    invoke-static {}, Lp42;->a()V

    .line 69
    .line 70
    .line 71
    goto :goto_0

    .line 72
    :cond_1
    invoke-static {}, Lp42;->a()V

    .line 73
    .line 74
    .line 75
    :goto_0
    return-object v4

    .line 76
    :pswitch_1
    new-instance v0, Lp32;

    .line 77
    .line 78
    iget-object p0, p0, Lcl1;->d0:Ljava/lang/Object;

    .line 79
    .line 80
    check-cast p0, Lxt2;

    .line 81
    .line 82
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    check-cast p0, Ll01;

    .line 87
    .line 88
    invoke-direct {v0, p0}, Lp32;-><init>(Ll01;)V

    .line 89
    .line 90
    .line 91
    return-object v0

    .line 92
    :pswitch_2
    :try_start_0
    const-class v0, Lcom/facebook/imagepipeline/memory/AshmemMemoryChunkPool;

    .line 93
    .line 94
    filled-new-array {v3, v2, v1}, [Ljava/lang/Class;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 103
    .line 104
    check-cast p0, Lcl1;

    .line 105
    .line 106
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 107
    .line 108
    check-cast v1, Lhw1;

    .line 109
    .line 110
    iget-object v2, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v2, Ll32;

    .line 113
    .line 114
    iget-object p0, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 115
    .line 116
    check-cast p0, Liw1;

    .line 117
    .line 118
    filled-new-array {v1, v2, p0}, [Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object p0

    .line 122
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object p0

    .line 126
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    check-cast p0, Lnq1;
    :try_end_0
    .catch Ljava/lang/ClassNotFoundException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/IllegalAccessException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/InstantiationException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/NoSuchMethodException; {:try_start_0 .. :try_end_0} :catch_0
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_0 .. :try_end_0} :catch_0

    .line 130
    .line 131
    move-object v4, p0

    .line 132
    :catch_0
    return-object v4

    .line 133
    :pswitch_3
    :try_start_1
    const-class v0, Lcom/facebook/imagepipeline/memory/NativeMemoryChunkPool;

    .line 134
    .line 135
    filled-new-array {v3, v2, v1}, [Ljava/lang/Class;

    .line 136
    .line 137
    .line 138
    move-result-object v1

    .line 139
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 144
    .line 145
    check-cast p0, Lcl1;

    .line 146
    .line 147
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 148
    .line 149
    check-cast v1, Lhw1;

    .line 150
    .line 151
    iget-object v2, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 152
    .line 153
    check-cast v2, Ll32;

    .line 154
    .line 155
    iget-object p0, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 156
    .line 157
    check-cast p0, Liw1;

    .line 158
    .line 159
    filled-new-array {v1, v2, p0}, [Ljava/lang/Object;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 164
    .line 165
    .line 166
    move-result-object p0

    .line 167
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 168
    .line 169
    .line 170
    check-cast p0, Lnq1;
    :try_end_1
    .catch Ljava/lang/ClassNotFoundException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/IllegalAccessException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/InstantiationException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/NoSuchMethodException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_1 .. :try_end_1} :catch_1

    .line 171
    .line 172
    move-object v4, p0

    .line 173
    :catch_1
    return-object v4

    .line 174
    :pswitch_4
    new-instance v0, Liw1;

    .line 175
    .line 176
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 177
    .line 178
    check-cast p0, Lcl1;

    .line 179
    .line 180
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 181
    .line 182
    check-cast v1, Lhw1;

    .line 183
    .line 184
    iget-object p0, p0, Lcl1;->Y:Ljava/lang/Object;

    .line 185
    .line 186
    check-cast p0, Ll32;

    .line 187
    .line 188
    const/16 v2, 0xe

    .line 189
    .line 190
    invoke-direct {v0, v2}, Liw1;-><init>(B)V

    .line 191
    .line 192
    .line 193
    iget v2, p0, Ll32;->d:I

    .line 194
    .line 195
    if-lez v2, :cond_2

    .line 196
    .line 197
    new-instance v2, Ldt0;

    .line 198
    .line 199
    invoke-static {}, Liw1;->t()Liw1;

    .line 200
    .line 201
    .line 202
    move-result-object v3

    .line 203
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 204
    .line 205
    .line 206
    invoke-direct {v2, v1, p0, v3}, Ll01;-><init>(Lhw1;Ll32;Liw1;)V

    .line 207
    .line 208
    .line 209
    move-object v4, v0

    .line 210
    goto :goto_1

    .line 211
    :cond_2
    invoke-static {}, Lp42;->a()V

    .line 212
    .line 213
    .line 214
    :goto_1
    return-object v4

    .line 215
    :pswitch_5
    :try_start_2
    const-class v0, Lcom/facebook/imagepipeline/memory/BufferMemoryChunkPool;

    .line 216
    .line 217
    filled-new-array {v3, v2, v1}, [Ljava/lang/Class;

    .line 218
    .line 219
    .line 220
    move-result-object v1

    .line 221
    invoke-virtual {v0, v1}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 222
    .line 223
    .line 224
    move-result-object v0

    .line 225
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 226
    .line 227
    check-cast p0, Lcl1;

    .line 228
    .line 229
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 230
    .line 231
    check-cast v1, Lhw1;

    .line 232
    .line 233
    iget-object v2, p0, Lcl1;->a0:Ljava/lang/Object;

    .line 234
    .line 235
    check-cast v2, Ll32;

    .line 236
    .line 237
    iget-object p0, p0, Lcl1;->b0:Ljava/lang/Object;

    .line 238
    .line 239
    check-cast p0, Liw1;

    .line 240
    .line 241
    filled-new-array {v1, v2, p0}, [Ljava/lang/Object;

    .line 242
    .line 243
    .line 244
    move-result-object p0

    .line 245
    invoke-virtual {v0, p0}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 246
    .line 247
    .line 248
    move-result-object p0

    .line 249
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 250
    .line 251
    .line 252
    check-cast p0, Lnq1;
    :try_end_2
    .catch Ljava/lang/ClassNotFoundException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/IllegalAccessException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/InstantiationException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/NoSuchMethodException; {:try_start_2 .. :try_end_2} :catch_2
    .catch Ljava/lang/reflect/InvocationTargetException; {:try_start_2 .. :try_end_2} :catch_2

    .line 253
    .line 254
    move-object v4, p0

    .line 255
    :catch_2
    return-object v4

    .line 256
    :pswitch_6
    iget-object p0, p0, Lcl1;->W:Ljava/lang/Object;

    .line 257
    .line 258
    check-cast p0, Lcl1;

    .line 259
    .line 260
    new-instance v0, Lqk;

    .line 261
    .line 262
    iget-object v1, p0, Lcl1;->Z:Ljava/lang/Object;

    .line 263
    .line 264
    check-cast v1, Lhw1;

    .line 265
    .line 266
    iget-object v2, p0, Lcl1;->W:Ljava/lang/Object;

    .line 267
    .line 268
    check-cast v2, Ll32;

    .line 269
    .line 270
    iget-object p0, p0, Lcl1;->X:Ljava/lang/Object;

    .line 271
    .line 272
    check-cast p0, Liw1;

    .line 273
    .line 274
    invoke-direct {v0, v1, v2, p0}, Lrh;-><init>(Lsq1;Ll32;Lm32;)V

    .line 275
    .line 276
    .line 277
    iget-object p0, v0, Lrh;->e0:Lm32;

    .line 278
    .line 279
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 280
    .line 281
    .line 282
    return-object v0

    .line 283
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
