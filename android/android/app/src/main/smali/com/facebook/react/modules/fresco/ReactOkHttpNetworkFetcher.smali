.class public final Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher;
.super Lry1;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher$WhenMappings;
    }
.end annotation


# direct methods
.method public constructor <init>(Loy1;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lry1;-><init>(Loy1;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final getHeaders(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReadableMap;",
            ")",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    invoke-interface {p1}, Lcom/facebook/react/bridge/ReadableMap;->keySetIterator()Lcom/facebook/react/bridge/ReadableMapKeySetIterator;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    new-instance v0, Ljava/util/HashMap;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 12
    .line 13
    .line 14
    :cond_1
    :goto_0
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->hasNextKey()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-eqz v1, :cond_2

    .line 19
    .line 20
    invoke-interface {p0}, Lcom/facebook/react/bridge/ReadableMapKeySetIterator;->nextKey()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    if-eqz v2, :cond_1

    .line 29
    .line 30
    invoke-interface {v0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    return-object v0
.end method


# virtual methods
.method public bridge synthetic fetch(Lbr0;Lwv1;)V
    .locals 0

    .line 177
    check-cast p1, Lqy1;

    invoke-virtual {p0, p1, p2}, Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher;->fetch(Lqy1;Lwv1;)V

    return-void
.end method

.method public fetch(Lqy1;Lwv1;)V
    .locals 21

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-static {}, Landroid/os/SystemClock;->elapsedRealtime()J

    .line 12
    .line 13
    .line 14
    move-result-wide v2

    .line 15
    iput-wide v2, v1, Lqy1;->h:J

    .line 16
    .line 17
    invoke-virtual {v1}, Lbr0;->b()Landroid/net/Uri;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    iget-object v3, v1, Lbr0;->b:Li62;

    .line 22
    .line 23
    check-cast v3, Lth;

    .line 24
    .line 25
    iget-object v3, v3, Lth;->a:Lld1;

    .line 26
    .line 27
    instance-of v4, v3, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    .line 28
    .line 29
    const/4 v5, 0x1

    .line 30
    const/4 v6, 0x0

    .line 31
    const/4 v7, 0x0

    .line 32
    const/4 v8, -0x1

    .line 33
    if-eqz v4, :cond_4

    .line 34
    .line 35
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    check-cast v3, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;

    .line 39
    .line 40
    invoke-virtual {v3}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->getHeaders$ReactAndroid()Lcom/facebook/react/bridge/ReadableMap;

    .line 41
    .line 42
    .line 43
    move-result-object v4

    .line 44
    invoke-direct {v0, v4}, Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher;->getHeaders(Lcom/facebook/react/bridge/ReadableMap;)Ljava/util/Map;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    invoke-virtual {v3}, Lcom/facebook/react/modules/fresco/ReactNetworkImageRequest;->getCacheControl$ReactAndroid()Lcom/facebook/react/modules/fresco/ImageCacheControl;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    sget-object v9, Lcom/facebook/react/modules/fresco/ReactOkHttpNetworkFetcher$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 53
    .line 54
    invoke-virtual {v3}, Ljava/lang/Enum;->ordinal()I

    .line 55
    .line 56
    .line 57
    move-result v3

    .line 58
    aget v3, v9, v3

    .line 59
    .line 60
    if-eq v3, v5, :cond_3

    .line 61
    .line 62
    const/4 v9, 0x2

    .line 63
    const v10, 0x7fffffff

    .line 64
    .line 65
    .line 66
    sget-object v11, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 67
    .line 68
    if-eq v3, v9, :cond_2

    .line 69
    .line 70
    const/4 v9, 0x3

    .line 71
    if-eq v3, v9, :cond_1

    .line 72
    .line 73
    const/4 v9, 0x4

    .line 74
    if-ne v3, v9, :cond_0

    .line 75
    .line 76
    move v3, v7

    .line 77
    move v7, v5

    .line 78
    move v5, v3

    .line 79
    goto :goto_1

    .line 80
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_1
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 85
    .line 86
    .line 87
    move v3, v5

    .line 88
    move v5, v7

    .line 89
    :goto_0
    move v8, v10

    .line 90
    goto :goto_1

    .line 91
    :cond_2
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 92
    .line 93
    .line 94
    move v3, v7

    .line 95
    move v5, v3

    .line 96
    goto :goto_0

    .line 97
    :cond_3
    move v3, v7

    .line 98
    move v7, v5

    .line 99
    :goto_1
    move/from16 v17, v3

    .line 100
    .line 101
    move v9, v7

    .line 102
    move v15, v8

    .line 103
    move v8, v5

    .line 104
    goto :goto_2

    .line 105
    :cond_4
    move v9, v5

    .line 106
    move-object v4, v6

    .line 107
    move/from16 v17, v7

    .line 108
    .line 109
    move v15, v8

    .line 110
    move/from16 v8, v17

    .line 111
    .line 112
    :goto_2
    if-nez v4, :cond_5

    .line 113
    .line 114
    sget-object v4, Lwk0;->W:Lwk0;

    .line 115
    .line 116
    :cond_5
    invoke-static {v4}, Lek;->a(Ljava/util/Map;)Lh31;

    .line 117
    .line 118
    .line 119
    move-result-object v3

    .line 120
    new-instance v4, Led2;

    .line 121
    .line 122
    invoke-direct {v4}, Led2;-><init>()V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v3}, Lh31;->e()Lg31;

    .line 126
    .line 127
    .line 128
    move-result-object v3

    .line 129
    iput-object v3, v4, Led2;->c:Lg31;

    .line 130
    .line 131
    new-instance v7, Lom;

    .line 132
    .line 133
    const/16 v19, 0x0

    .line 134
    .line 135
    const/16 v20, 0x0

    .line 136
    .line 137
    const/4 v10, -0x1

    .line 138
    const/4 v11, -0x1

    .line 139
    const/4 v12, 0x0

    .line 140
    const/4 v13, 0x0

    .line 141
    const/4 v14, 0x0

    .line 142
    const/16 v16, -0x1

    .line 143
    .line 144
    const/16 v18, 0x0

    .line 145
    .line 146
    invoke-direct/range {v7 .. v20}, Lom;-><init>(ZZIIZZZIIZZZLjava/lang/String;)V

    .line 147
    .line 148
    .line 149
    invoke-virtual {v4, v7}, Led2;->c(Lom;)V

    .line 150
    .line 151
    .line 152
    invoke-virtual {v2}, Landroid/net/Uri;->toString()Ljava/lang/String;

    .line 153
    .line 154
    .line 155
    move-result-object v2

    .line 156
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v4, v2}, Led2;->g(Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    const-string v2, "GET"

    .line 163
    .line 164
    invoke-virtual {v4, v2, v6}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v4}, Led2;->b()Lgd2;

    .line 168
    .line 169
    .line 170
    move-result-object v2

    .line 171
    move-object/from16 v3, p2

    .line 172
    .line 173
    invoke-virtual {v0, v1, v3, v2}, Lry1;->fetchWithRequest(Lqy1;Lwv1;Lgd2;)V

    .line 174
    .line 175
    .line 176
    return-void
.end method

.method public bridge synthetic getPartialResultThrottle(Lbr0;)Ln12;
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return-object p0
.end method
