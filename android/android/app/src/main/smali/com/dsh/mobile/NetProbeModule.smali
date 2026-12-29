.class public final Lcom/dsh/mobile/NetProbeModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final client:Loy1;

.field private final stamp:Ljava/lang/ThreadLocal;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ThreadLocal<",
            "Lcom/dsh/mobile/ProbeStamp;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Ljava/lang/ThreadLocal;

    .line 8
    .line 9
    invoke-direct {p1}, Ljava/lang/ThreadLocal;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 13
    .line 14
    new-instance p1, Lny1;

    .line 15
    .line 16
    invoke-direct {p1}, Lny1;-><init>()V

    .line 17
    .line 18
    .line 19
    new-instance v0, Lcom/dsh/mobile/NetProbeModule$client$1;

    .line 20
    .line 21
    invoke-direct {v0, p0}, Lcom/dsh/mobile/NetProbeModule$client$1;-><init>(Lcom/dsh/mobile/NetProbeModule;)V

    .line 22
    .line 23
    .line 24
    sget-object v1, Lh43;->a:[B

    .line 25
    .line 26
    new-instance v1, Lsr2;

    .line 27
    .line 28
    const/4 v2, 0x4

    .line 29
    invoke-direct {v1, v0, v2}, Lsr2;-><init>(Ljava/lang/Object;B)V

    .line 30
    .line 31
    .line 32
    iput-object v1, p1, Lny1;->e:Lsr2;

    .line 33
    .line 34
    const/4 v0, 0x0

    .line 35
    iput-boolean v0, p1, Lny1;->f:Z

    .line 36
    .line 37
    iput-boolean v0, p1, Lny1;->h:Z

    .line 38
    .line 39
    iput-boolean v0, p1, Lny1;->i:Z

    .line 40
    .line 41
    new-instance v0, Loy1;

    .line 42
    .line 43
    invoke-direct {v0, p1}, Loy1;-><init>(Lny1;)V

    .line 44
    .line 45
    .line 46
    iput-object v0, p0, Lcom/dsh/mobile/NetProbeModule;->client:Loy1;

    .line 47
    .line 48
    return-void
.end method

.method public static synthetic a(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/NetProbeModule;->probe$lambda$0(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getStamp$p(Lcom/dsh/mobile/NetProbeModule;)Ljava/lang/ThreadLocal;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 2
    .line 3
    return-object p0
.end method

.method private final once(Ljava/lang/String;J)Lcom/dsh/mobile/ProbeResult;
    .locals 10

    .line 1
    const-string v0, "dsh-mobile-plugin"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x2

    .line 5
    const/4 v3, 0x0

    .line 6
    :try_start_0
    new-instance v4, Led2;

    .line 7
    .line 8
    invoke-direct {v4}, Led2;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {v4, p1}, Led2;->g(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string p1, "GET"

    .line 15
    .line 16
    invoke-virtual {v4, p1, v3}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 17
    .line 18
    .line 19
    const-string p1, "accept"

    .line 20
    .line 21
    const-string v5, "application/json"

    .line 22
    .line 23
    invoke-virtual {v4, p1, v5}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {v4}, Led2;->b()Lgd2;

    .line 27
    .line 28
    .line 29
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_2

    .line 30
    iget-object v4, p0, Lcom/dsh/mobile/NetProbeModule;->client:Loy1;

    .line 31
    .line 32
    invoke-virtual {v4}, Loy1;->a()Lny1;

    .line 33
    .line 34
    .line 35
    move-result-object v4

    .line 36
    sget-object v5, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 37
    .line 38
    invoke-virtual {v4, p2, p3, v5}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v4, p2, p3, v5}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {v4, p2, p3, v5}, Lny1;->a(JLjava/util/concurrent/TimeUnit;)V

    .line 45
    .line 46
    .line 47
    new-instance p2, Loy1;

    .line 48
    .line 49
    invoke-direct {p2, v4}, Loy1;-><init>(Lny1;)V

    .line 50
    .line 51
    .line 52
    new-instance p3, Ljb2;

    .line 53
    .line 54
    invoke-direct {p3, p2, p1, v1}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 55
    .line 56
    .line 57
    new-instance p1, Lcom/dsh/mobile/ProbeStamp;

    .line 58
    .line 59
    invoke-direct {p1}, Lcom/dsh/mobile/ProbeStamp;-><init>()V

    .line 60
    .line 61
    .line 62
    iget-object p2, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 63
    .line 64
    invoke-virtual {p2, p1}, Ljava/lang/ThreadLocal;->set(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    const/4 p2, 0x1

    .line 68
    :try_start_1
    invoke-virtual {p3}, Ljb2;->e()Lqe2;

    .line 69
    .line 70
    .line 71
    move-result-object p3
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_1
    .catch Lorg/json/JSONException; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_2

    .line 72
    :try_start_2
    invoke-virtual {p1}, Lcom/dsh/mobile/ProbeStamp;->getSentAt()J

    .line 73
    .line 74
    .line 75
    move-result-wide v4

    .line 76
    invoke-virtual {p1}, Lcom/dsh/mobile/ProbeStamp;->getFirstByteAt()J

    .line 77
    .line 78
    .line 79
    move-result-wide v6

    .line 80
    invoke-virtual {p3}, Lqe2;->e()Z

    .line 81
    .line 82
    .line 83
    move-result p1

    .line 84
    if-eqz p1, :cond_b

    .line 85
    .line 86
    const-wide/16 v8, 0x0

    .line 87
    .line 88
    cmp-long p1, v4, v8

    .line 89
    .line 90
    if-eqz p1, :cond_b

    .line 91
    .line 92
    cmp-long p1, v6, v4

    .line 93
    .line 94
    if-lez p1, :cond_b

    .line 95
    .line 96
    iget-object p1, p3, Lqe2;->d0:Lte2;

    .line 97
    .line 98
    if-eqz p1, :cond_a

    .line 99
    .line 100
    invoke-virtual {p1}, Lte2;->string()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p1

    .line 104
    if-eqz p1, :cond_a

    .line 105
    .line 106
    new-instance v1, Lorg/json/JSONTokener;

    .line 107
    .line 108
    invoke-direct {v1, p1}, Lorg/json/JSONTokener;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v1}, Lorg/json/JSONTokener;->nextValue()Ljava/lang/Object;

    .line 112
    .line 113
    .line 114
    move-result-object p1

    .line 115
    instance-of v8, p1, Lorg/json/JSONObject;

    .line 116
    .line 117
    if-eqz v8, :cond_0

    .line 118
    .line 119
    check-cast p1, Lorg/json/JSONObject;

    .line 120
    .line 121
    goto :goto_0

    .line 122
    :cond_0
    move-object p1, v3

    .line 123
    :goto_0
    if-nez p1, :cond_1

    .line 124
    .line 125
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 126
    .line 127
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 128
    .line 129
    .line 130
    goto/16 :goto_3

    .line 131
    .line 132
    :cond_1
    invoke-virtual {v1}, Lorg/json/JSONTokener;->nextClean()C

    .line 133
    .line 134
    .line 135
    move-result v1

    .line 136
    if-nez v1, :cond_9

    .line 137
    .line 138
    const-string v1, "ok"

    .line 139
    .line 140
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 141
    .line 142
    .line 143
    move-result-object v1

    .line 144
    sget-object v8, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 145
    .line 146
    invoke-static {v1, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 147
    .line 148
    .line 149
    move-result v1

    .line 150
    if-eqz v1, :cond_9

    .line 151
    .line 152
    const-string v1, "service"

    .line 153
    .line 154
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 155
    .line 156
    .line 157
    move-result-object v1

    .line 158
    instance-of v8, v1, Ljava/lang/String;

    .line 159
    .line 160
    if-eqz v8, :cond_2

    .line 161
    .line 162
    check-cast v1, Ljava/lang/String;

    .line 163
    .line 164
    goto :goto_1

    .line 165
    :cond_2
    move-object v1, v3

    .line 166
    :goto_1
    if-nez v1, :cond_3

    .line 167
    .line 168
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 169
    .line 170
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 171
    .line 172
    .line 173
    goto/16 :goto_3

    .line 174
    .line 175
    :cond_3
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 176
    .line 177
    .line 178
    move-result v8

    .line 179
    if-nez v8, :cond_4

    .line 180
    .line 181
    const-string v8, "dsh-mobile-relay"

    .line 182
    .line 183
    invoke-virtual {v1, v8}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 184
    .line 185
    .line 186
    move-result v8

    .line 187
    if-nez v8, :cond_4

    .line 188
    .line 189
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 190
    .line 191
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 192
    .line 193
    .line 194
    goto :goto_3

    .line 195
    :cond_4
    invoke-virtual {v1, v0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 196
    .line 197
    .line 198
    move-result v0

    .line 199
    if-eqz v0, :cond_7

    .line 200
    .line 201
    const-string v0, "instanceId"

    .line 202
    .line 203
    invoke-virtual {p1, v0}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 204
    .line 205
    .line 206
    move-result-object p1

    .line 207
    instance-of v0, p1, Ljava/lang/String;

    .line 208
    .line 209
    if-eqz v0, :cond_5

    .line 210
    .line 211
    check-cast p1, Ljava/lang/String;

    .line 212
    .line 213
    goto :goto_2

    .line 214
    :cond_5
    move-object p1, v3

    .line 215
    :goto_2
    if-nez p1, :cond_6

    .line 216
    .line 217
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 218
    .line 219
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 220
    .line 221
    .line 222
    goto :goto_3

    .line 223
    :cond_6
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 224
    .line 225
    .line 226
    move-result v0

    .line 227
    if-eqz v0, :cond_8

    .line 228
    .line 229
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 230
    .line 231
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 232
    .line 233
    .line 234
    goto :goto_3

    .line 235
    :cond_7
    move-object p1, v3

    .line 236
    :cond_8
    new-instance v0, Lcom/dsh/mobile/ProbeResult;

    .line 237
    .line 238
    new-instance v8, Lcom/dsh/mobile/ProbeSample;

    .line 239
    .line 240
    sub-long/2addr v6, v4

    .line 241
    long-to-double v4, v6

    .line 242
    const-wide v6, 0x412e848000000000L    # 1000000.0

    .line 243
    .line 244
    .line 245
    .line 246
    .line 247
    div-double/2addr v4, v6

    .line 248
    invoke-static {v4, v5}, Ljava/lang/Math;->round(D)J

    .line 249
    .line 250
    .line 251
    move-result-wide v4

    .line 252
    long-to-double v4, v4

    .line 253
    invoke-direct {v8, v4, v5, v1, p1}, Lcom/dsh/mobile/ProbeSample;-><init>(DLjava/lang/String;Ljava/lang/String;)V

    .line 254
    .line 255
    .line 256
    invoke-direct {v0, p2, v8}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 257
    .line 258
    .line 259
    :try_start_3
    invoke-virtual {p3}, Lqe2;->close()V
    :try_end_3
    .catch Ljava/io/IOException; {:try_start_3 .. :try_end_3} :catch_1
    .catch Lorg/json/JSONException; {:try_start_3 .. :try_end_3} :catch_0
    .catchall {:try_start_3 .. :try_end_3} :catchall_2

    .line 260
    .line 261
    .line 262
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 263
    .line 264
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 265
    .line 266
    .line 267
    return-object v0

    .line 268
    :cond_9
    :try_start_4
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 269
    .line 270
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 271
    .line 272
    .line 273
    goto :goto_3

    .line 274
    :cond_a
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 275
    .line 276
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 277
    .line 278
    .line 279
    goto :goto_3

    .line 280
    :cond_b
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 281
    .line 282
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 283
    .line 284
    .line 285
    :goto_3
    :try_start_5
    invoke-virtual {p3}, Lqe2;->close()V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_1
    .catch Lorg/json/JSONException; {:try_start_5 .. :try_end_5} :catch_0
    .catchall {:try_start_5 .. :try_end_5} :catchall_2

    .line 286
    .line 287
    .line 288
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 289
    .line 290
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 291
    .line 292
    .line 293
    return-object p1

    .line 294
    :catchall_0
    move-exception p1

    .line 295
    :try_start_6
    throw p1
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_1

    .line 296
    :catchall_1
    move-exception v0

    .line 297
    :try_start_7
    invoke-static {p3, p1}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 298
    .line 299
    .line 300
    throw v0
    :try_end_7
    .catch Ljava/io/IOException; {:try_start_7 .. :try_end_7} :catch_1
    .catch Lorg/json/JSONException; {:try_start_7 .. :try_end_7} :catch_0
    .catchall {:try_start_7 .. :try_end_7} :catchall_2

    .line 301
    :catch_0
    :try_start_8
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 302
    .line 303
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 304
    .line 305
    .line 306
    goto :goto_4

    .line 307
    :catch_1
    new-instance p1, Lcom/dsh/mobile/ProbeResult;

    .line 308
    .line 309
    invoke-direct {p1, p2, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_2

    .line 310
    .line 311
    .line 312
    :goto_4
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 313
    .line 314
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 315
    .line 316
    .line 317
    return-object p1

    .line 318
    :catchall_2
    move-exception p1

    .line 319
    iget-object p0, p0, Lcom/dsh/mobile/NetProbeModule;->stamp:Ljava/lang/ThreadLocal;

    .line 320
    .line 321
    invoke-virtual {p0}, Ljava/lang/ThreadLocal;->remove()V

    .line 322
    .line 323
    .line 324
    throw p1

    .line 325
    :catch_2
    new-instance p0, Lcom/dsh/mobile/ProbeResult;

    .line 326
    .line 327
    invoke-direct {p0, v1, v3, v2, v3}, Lcom/dsh/mobile/ProbeResult;-><init>(ZLcom/dsh/mobile/ProbeSample;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 328
    .line 329
    .line 330
    return-object p0
.end method

.method private static final probe$lambda$0(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V
    .locals 17

    .line 1
    move-object/from16 v1, p2

    .line 2
    .line 3
    :try_start_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual/range {p0 .. p0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v2

    .line 11
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 15
    .line 16
    .line 17
    move-result v3

    .line 18
    if-eqz v3, :cond_7

    .line 19
    .line 20
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    check-cast v3, Ljava/lang/String;

    .line 28
    .line 29
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 30
    .line 31
    .line 32
    move-result-object v4

    .line 33
    const/4 v5, 0x0

    .line 34
    const/4 v6, 0x0

    .line 35
    move/from16 v9, p1

    .line 36
    .line 37
    move v7, v5

    .line 38
    move-object v8, v6

    .line 39
    move v6, v7

    .line 40
    :goto_1
    if-ge v5, v9, :cond_5

    .line 41
    .line 42
    move-object/from16 v10, p3

    .line 43
    .line 44
    move-wide/from16 v11, p4

    .line 45
    .line 46
    invoke-direct {v10, v3, v11, v12}, Lcom/dsh/mobile/NetProbeModule;->once(Ljava/lang/String;J)Lcom/dsh/mobile/ProbeResult;

    .line 47
    .line 48
    .line 49
    move-result-object v13

    .line 50
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeResult;->getAttempted()Z

    .line 51
    .line 52
    .line 53
    move-result v14

    .line 54
    if-eqz v14, :cond_0

    .line 55
    .line 56
    add-int/lit8 v6, v6, 0x1

    .line 57
    .line 58
    :cond_0
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeResult;->getSample()Lcom/dsh/mobile/ProbeSample;

    .line 59
    .line 60
    .line 61
    move-result-object v13

    .line 62
    if-nez v13, :cond_1

    .line 63
    .line 64
    move/from16 p0, v5

    .line 65
    .line 66
    move/from16 v16, v6

    .line 67
    .line 68
    goto :goto_2

    .line 69
    :cond_1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 70
    .line 71
    .line 72
    move-result-object v14

    .line 73
    const-string v15, "ms"

    .line 74
    .line 75
    move/from16 p0, v5

    .line 76
    .line 77
    move/from16 v16, v6

    .line 78
    .line 79
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeSample;->getMs()D

    .line 80
    .line 81
    .line 82
    move-result-wide v5

    .line 83
    invoke-interface {v14, v15, v5, v6}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 84
    .line 85
    .line 86
    const-string v5, "service"

    .line 87
    .line 88
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeSample;->getService()Ljava/lang/String;

    .line 89
    .line 90
    .line 91
    move-result-object v6

    .line 92
    invoke-interface {v14, v5, v6}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeSample;->getInstanceId()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object v5

    .line 99
    if-eqz v5, :cond_2

    .line 100
    .line 101
    const-string v6, "instanceId"

    .line 102
    .line 103
    invoke-interface {v14, v6, v5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 104
    .line 105
    .line 106
    :cond_2
    invoke-interface {v4, v14}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 107
    .line 108
    .line 109
    add-int/lit8 v7, v7, 0x1

    .line 110
    .line 111
    if-eqz v8, :cond_3

    .line 112
    .line 113
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeSample;->getMs()D

    .line 114
    .line 115
    .line 116
    move-result-wide v5

    .line 117
    invoke-virtual {v8}, Ljava/lang/Number;->doubleValue()D

    .line 118
    .line 119
    .line 120
    move-result-wide v14

    .line 121
    cmpg-double v5, v5, v14

    .line 122
    .line 123
    if-gez v5, :cond_4

    .line 124
    .line 125
    :cond_3
    invoke-virtual {v13}, Lcom/dsh/mobile/ProbeSample;->getMs()D

    .line 126
    .line 127
    .line 128
    move-result-wide v5

    .line 129
    invoke-static {v5, v6}, Ljava/lang/Double;->valueOf(D)Ljava/lang/Double;

    .line 130
    .line 131
    .line 132
    move-result-object v8

    .line 133
    :cond_4
    :goto_2
    add-int/lit8 v5, p0, 0x1

    .line 134
    .line 135
    move/from16 v6, v16

    .line 136
    .line 137
    goto :goto_1

    .line 138
    :cond_5
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 139
    .line 140
    .line 141
    move-result-object v5

    .line 142
    const-string v13, "url"

    .line 143
    .line 144
    invoke-interface {v5, v13, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 145
    .line 146
    .line 147
    const-string v3, "minMs"

    .line 148
    .line 149
    if-nez v8, :cond_6

    .line 150
    .line 151
    :try_start_1
    invoke-interface {v5, v3}, Lcom/facebook/react/bridge/WritableMap;->putNull(Ljava/lang/String;)V

    .line 152
    .line 153
    .line 154
    goto :goto_3

    .line 155
    :cond_6
    invoke-virtual {v8}, Ljava/lang/Double;->doubleValue()D

    .line 156
    .line 157
    .line 158
    move-result-wide v13

    .line 159
    invoke-interface {v5, v3, v13, v14}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 160
    .line 161
    .line 162
    :goto_3
    const-string v3, "succeeded"

    .line 163
    .line 164
    invoke-interface {v5, v3, v7}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 165
    .line 166
    .line 167
    const-string v3, "attempted"

    .line 168
    .line 169
    invoke-interface {v5, v3, v6}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 170
    .line 171
    .line 172
    const-string v3, "samples"

    .line 173
    .line 174
    invoke-interface {v5, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 175
    .line 176
    .line 177
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 178
    .line 179
    .line 180
    goto/16 :goto_0

    .line 181
    .line 182
    :cond_7
    invoke-interface {v1, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 183
    .line 184
    .line 185
    return-void

    .line 186
    :catch_0
    move-exception v0

    .line 187
    const-string v2, "net_probe_failed"

    .line 188
    .line 189
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 190
    .line 191
    .line 192
    move-result-object v3

    .line 193
    invoke-interface {v1, v2, v3, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 194
    .line 195
    .line 196
    return-void
.end method


# virtual methods
.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHNetProbe"

    .line 2
    .line 3
    return-object p0
.end method

.method public final probe(Lcom/facebook/react/bridge/ReadableArray;IILcom/facebook/react/bridge/Promise;)V
    .locals 8
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v1, Ljava/util/ArrayList;

    .line 8
    .line 9
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 10
    .line 11
    .line 12
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    const/4 v2, 0x0

    .line 17
    :goto_0
    if-ge v2, v0, :cond_3

    .line 18
    .line 19
    invoke-interface {p1, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v3

    .line 23
    if-eqz v3, :cond_0

    .line 24
    .line 25
    invoke-static {v3}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 26
    .line 27
    .line 28
    move-result-object v3

    .line 29
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    goto :goto_1

    .line 34
    :cond_0
    const/4 v3, 0x0

    .line 35
    :goto_1
    if-nez v3, :cond_1

    .line 36
    .line 37
    const-string v3, ""

    .line 38
    .line 39
    :cond_1
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    if-lez v4, :cond_2

    .line 44
    .line 45
    invoke-virtual {v1, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 46
    .line 47
    .line 48
    :cond_2
    add-int/lit8 v2, v2, 0x1

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_3
    invoke-virtual {v1}, Ljava/util/ArrayList;->isEmpty()Z

    .line 52
    .line 53
    .line 54
    move-result p1

    .line 55
    if-eqz p1, :cond_4

    .line 56
    .line 57
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-interface {p4, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    return-void

    .line 65
    :cond_4
    const/4 p1, 0x5

    .line 66
    const/4 v7, 0x1

    .line 67
    invoke-static {p2, v7, p1}, Lhw3;->c(III)I

    .line 68
    .line 69
    .line 70
    move-result v2

    .line 71
    const/16 p1, 0xc8

    .line 72
    .line 73
    const/16 p2, 0x2710

    .line 74
    .line 75
    invoke-static {p3, p1, p2}, Lhw3;->c(III)I

    .line 76
    .line 77
    .line 78
    move-result p1

    .line 79
    int-to-long v5, p1

    .line 80
    new-instance p1, Ljava/lang/Thread;

    .line 81
    .line 82
    new-instance v0, Lpv1;

    .line 83
    .line 84
    move-object v4, p0

    .line 85
    move-object v3, p4

    .line 86
    invoke-direct/range {v0 .. v6}, Lpv1;-><init>(Ljava/util/ArrayList;ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/NetProbeModule;J)V

    .line 87
    .line 88
    .line 89
    const-string p0, "dsh-net-probe"

    .line 90
    .line 91
    invoke-direct {p1, v0, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 92
    .line 93
    .line 94
    invoke-virtual {p1, v7}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {p1}, Ljava/lang/Thread;->start()V

    .line 98
    .line 99
    .line 100
    return-void
.end method
