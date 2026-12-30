.class public final Lcom/dsh/mobile/KeepAliveModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/KeepAliveModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/KeepAliveModule$Companion;

.field private static volatile lastDeliveredSample:Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;

.field private static latestContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private static final lock:Ljava/lang/Object;

.field private static pendingDeviceId:Ljava/lang/String;

.field private static pendingSessionId:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/KeepAliveModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/KeepAliveModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/KeepAliveModule;->Companion:Lcom/dsh/mobile/KeepAliveModule$Companion;

    .line 8
    .line 9
    new-instance v0, Ljava/lang/Object;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 12
    .line 13
    .line 14
    sput-object v0, Lcom/dsh/mobile/KeepAliveModule;->lock:Ljava/lang/Object;

    .line 15
    .line 16
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    sput-object p1, Lcom/dsh/mobile/KeepAliveModule;->latestContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/KeepAliveModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/KeepAliveModule;->notifyTaskEventAfter$lambda$0(Lcom/dsh/mobile/KeepAliveModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getLatestContext$cp()Lcom/facebook/react/bridge/ReactApplicationContext;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveModule;->latestContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getLock$cp()Ljava/lang/Object;
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveModule;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$setPendingDeviceId$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/KeepAliveModule;->pendingDeviceId:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPendingSessionId$cp(Ljava/lang/String;)V
    .locals 0

    .line 1
    sput-object p0, Lcom/dsh/mobile/KeepAliveModule;->pendingSessionId:Ljava/lang/String;

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/Promise;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/KeepAliveModule;->probePromotion$lambda$0(Lcom/facebook/react/bridge/Promise;Z)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final channelFor(Lorg/json/JSONArray;Ljava/lang/String;)Lorg/json/JSONObject;
    .locals 5

    .line 1
    invoke-virtual {p1}, Lorg/json/JSONArray;->length()I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 v0, 0x0

    .line 6
    const/4 v1, 0x0

    .line 7
    :goto_0
    if-ge v1, p0, :cond_2

    .line 8
    .line 9
    invoke-virtual {p1, v1}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    if-eqz v2, :cond_1

    .line 14
    .line 15
    if-nez v0, :cond_0

    .line 16
    .line 17
    move-object v0, v2

    .line 18
    :cond_0
    const-string v3, "id"

    .line 19
    .line 20
    const-string v4, ""

    .line 21
    .line 22
    invoke-virtual {v2, v3, v4}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const/4 v4, 0x1

    .line 30
    invoke-static {v3, p2, v4}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 31
    .line 32
    .line 33
    move-result v3

    .line 34
    if-eqz v3, :cond_1

    .line 35
    .line 36
    return-object v2

    .line 37
    :cond_1
    add-int/lit8 v1, v1, 0x1

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_2
    return-object v0
.end method

.method private final emptySnapshot(Ljava/lang/String;)Ljava/lang/String;
    .locals 4

    .line 1
    new-instance p0, Lorg/json/JSONObject;

    .line 2
    .line 3
    invoke-direct {p0}, Lorg/json/JSONObject;-><init>()V

    .line 4
    .line 5
    .line 6
    const-string v0, "platform"

    .line 7
    .line 8
    const-string v1, "android"

    .line 9
    .line 10
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-string v0, "capturedAt"

    .line 15
    .line 16
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 17
    .line 18
    .line 19
    move-result-wide v1

    .line 20
    invoke-virtual {p0, v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    new-instance v0, Lorg/json/JSONObject;

    .line 25
    .line 26
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 27
    .line 28
    .line 29
    const-string v1, "notificationsEnabled"

    .line 30
    .line 31
    const/4 v2, 0x0

    .line 32
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    sget-object v1, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 37
    .line 38
    const-string v3, "soundEnabled"

    .line 39
    .line 40
    invoke-virtual {v0, v3, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    const-string v3, "lockscreenEnabled"

    .line 45
    .line 46
    invoke-virtual {v0, v3, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-string v3, "alertEnabled"

    .line 51
    .line 52
    invoke-virtual {v0, v3, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    const-string v3, "notificationCenterEnabled"

    .line 57
    .line 58
    invoke-virtual {v0, v3, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 59
    .line 60
    .line 61
    move-result-object v0

    .line 62
    const-string v3, "permission"

    .line 63
    .line 64
    invoke-virtual {p0, v3, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 65
    .line 66
    .line 67
    move-result-object p0

    .line 68
    new-instance v0, Lorg/json/JSONArray;

    .line 69
    .line 70
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 71
    .line 72
    .line 73
    const-string v3, "channels"

    .line 74
    .line 75
    invoke-virtual {p0, v3, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    new-instance v0, Lorg/json/JSONArray;

    .line 80
    .line 81
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 82
    .line 83
    .line 84
    const-string v3, "activeIds"

    .line 85
    .line 86
    invoke-virtual {p0, v3, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    new-instance v0, Lorg/json/JSONObject;

    .line 91
    .line 92
    invoke-direct {v0}, Lorg/json/JSONObject;-><init>()V

    .line 93
    .line 94
    .line 95
    const-string v3, "supported"

    .line 96
    .line 97
    invoke-virtual {v0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 98
    .line 99
    .line 100
    move-result-object v0

    .line 101
    const-string v2, "promoted"

    .line 102
    .line 103
    invoke-virtual {v0, v2, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 104
    .line 105
    .line 106
    move-result-object v0

    .line 107
    new-instance v2, Lorg/json/JSONArray;

    .line 108
    .line 109
    invoke-direct {v2}, Lorg/json/JSONArray;-><init>()V

    .line 110
    .line 111
    .line 112
    const-string v3, "cards"

    .line 113
    .line 114
    invoke-virtual {v0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 115
    .line 116
    .line 117
    move-result-object v0

    .line 118
    const-string v2, "live"

    .line 119
    .line 120
    invoke-virtual {p0, v2, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    const-string v0, "lastDelivered"

    .line 125
    .line 126
    invoke-virtual {p0, v0, v1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 127
    .line 128
    .line 129
    move-result-object p0

    .line 130
    new-instance v0, Lorg/json/JSONArray;

    .line 131
    .line 132
    invoke-direct {v0}, Lorg/json/JSONArray;-><init>()V

    .line 133
    .line 134
    .line 135
    invoke-virtual {v0, p1}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 136
    .line 137
    .line 138
    move-result-object p1

    .line 139
    const-string v0, "notes"

    .line 140
    .line 141
    invoke-virtual {p0, v0, p1}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object p0

    .line 149
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 150
    .line 151
    .line 152
    return-object p0
.end method

.method private static final getNotificationSnapshot$nullableBool(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;)Z

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    sget-object p0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 23
    .line 24
    :goto_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    return-object p0
.end method

.method private static final getNotificationSnapshot$nullableInt(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    goto :goto_0

    .line 22
    :cond_0
    sget-object p0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 23
    .line 24
    :goto_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    return-object p0
.end method

.method public static final handleNotificationIntent(Landroid/content/Intent;)V
    .locals 1

    .line 1
    sget-object v0, Lcom/dsh/mobile/KeepAliveModule;->Companion:Lcom/dsh/mobile/KeepAliveModule$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/KeepAliveModule$Companion;->handleNotificationIntent(Landroid/content/Intent;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private static final notifyTaskEventAfter$lambda$0(Lcom/dsh/mobile/KeepAliveModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 7

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    const-string p0, ""

    .line 11
    .line 12
    if-nez p3, :cond_0

    .line 13
    .line 14
    move-object v4, p0

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    move-object v4, p3

    .line 17
    :goto_0
    if-nez p4, :cond_1

    .line 18
    .line 19
    move-object v5, p0

    .line 20
    goto :goto_1

    .line 21
    :cond_1
    move-object v5, p4

    .line 22
    :goto_1
    if-nez p5, :cond_2

    .line 23
    .line 24
    move-object v6, p0

    .line 25
    :goto_2
    move-object v2, p1

    .line 26
    move-object v3, p2

    .line 27
    goto :goto_3

    .line 28
    :cond_2
    move-object v6, p5

    .line 29
    goto :goto_2

    .line 30
    :goto_3
    invoke-virtual/range {v0 .. v6}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyDebugTask(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method private static final probePromotion$lambda$0(Lcom/facebook/react/bridge/Promise;Z)Ln13;
    .locals 0

    .line 1
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 2
    .line 3
    .line 4
    move-result-object p1

    .line 5
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    sget-object p0, Ln13;->a:Ln13;

    .line 9
    .line 10
    return-object p0
.end method


# virtual methods
.method public final cleanStaleNotificationChannels(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->cleanStaleNotificationChannels(Landroid/content/Context;)I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :catch_0
    move-exception p0

    .line 26
    const-string v0, "CLEAN_STALE_CHANNELS_FAILED"

    .line 27
    .line 28
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final clearNotificationDebugLog()V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->clearNotificationDebugLog()V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final clearTaskNotifications(Ljava/lang/String;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    if-nez p2, :cond_0

    .line 14
    .line 15
    const-string p2, ""

    .line 16
    .line 17
    :cond_0
    invoke-virtual {v0, p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->clearTaskNotifications(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final getInitialNotificationDeviceId(Lcom/facebook/react/bridge/Promise;)V
    .locals 4
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/KeepAliveModule;->lock:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveModule;->pendingDeviceId:Ljava/lang/String;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-nez v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    const-string v3, "com.dsh.mobile.extra.DEVICE_ID"

    .line 29
    .line 30
    invoke-virtual {v1, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move-object v1, v2

    .line 36
    :cond_1
    :goto_0
    sput-object v2, Lcom/dsh/mobile/KeepAliveModule;->pendingDeviceId:Ljava/lang/String;

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-eqz p0, :cond_2

    .line 47
    .line 48
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    if-eqz p0, :cond_2

    .line 53
    .line 54
    const-string v2, "com.dsh.mobile.extra.DEVICE_ID"

    .line 55
    .line 56
    invoke-virtual {p0, v2}, Landroid/content/Intent;->removeExtra(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    :cond_2
    monitor-exit v0

    .line 60
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    monitor-exit v0

    .line 66
    throw p0
.end method

.method public final getInitialNotificationSession(Lcom/facebook/react/bridge/Promise;)V
    .locals 4
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/KeepAliveModule;->lock:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/KeepAliveModule;->pendingSessionId:Ljava/lang/String;

    .line 8
    .line 9
    const/4 v2, 0x0

    .line 10
    if-nez v1, :cond_1

    .line 11
    .line 12
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {v1}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    if-eqz v1, :cond_0

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    if-eqz v1, :cond_0

    .line 27
    .line 28
    const-string v3, "com.dsh.mobile.extra.SESSION_ID"

    .line 29
    .line 30
    invoke-virtual {v1, v3}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    goto :goto_0

    .line 35
    :cond_0
    move-object v1, v2

    .line 36
    :cond_1
    :goto_0
    sput-object v2, Lcom/dsh/mobile/KeepAliveModule;->pendingSessionId:Ljava/lang/String;

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    if-eqz p0, :cond_2

    .line 47
    .line 48
    invoke-virtual {p0}, Landroid/app/Activity;->getIntent()Landroid/content/Intent;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    if-eqz p0, :cond_2

    .line 53
    .line 54
    const-string v2, "com.dsh.mobile.extra.SESSION_ID"

    .line 55
    .line 56
    invoke-virtual {p0, v2}, Landroid/content/Intent;->removeExtra(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 57
    .line 58
    .line 59
    :cond_2
    monitor-exit v0

    .line 60
    invoke-interface {p1, v1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :catchall_0
    move-exception p0

    .line 65
    monitor-exit v0

    .line 66
    throw p0
.end method

.method public final getLivePreview(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->livePreviewJson(Landroid/content/Context;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    const/4 p0, 0x0

    .line 22
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    return-void
.end method

.method public final getLiveUpdateStatus(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->liveUpdateStatusJson(Landroid/content/Context;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    const-string v0, "LIVE_UPDATE_STATUS_FAILED"

    .line 23
    .line 24
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHKeepAlive"

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNotificationDebugInfo(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->debugInfoJson(Landroid/content/Context;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    const-string v0, "NOTIFY_DEBUG_INFO_FAILED"

    .line 23
    .line 24
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final getNotificationDebugLog(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notificationDebugLog()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final getNotificationSnapshot(Lcom/facebook/react/bridge/Promise;)V
    .locals 21
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    const-string v0, "livePromoted"

    .line 4
    .line 5
    const-string v3, "activeIds"

    .line 6
    .line 7
    const-string v4, "lockscreenVisibility"

    .line 8
    .line 9
    const-string v5, "importance"

    .line 10
    .line 11
    const-string v6, "channels"

    .line 12
    .line 13
    const-string v7, "notificationsEnabled"

    .line 14
    .line 15
    const-string v8, ""

    .line 16
    .line 17
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    :try_start_0
    new-instance v9, Lorg/json/JSONObject;

    .line 21
    .line 22
    sget-object v10, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 23
    .line 24
    invoke-virtual {v1}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 25
    .line 26
    .line 27
    move-result-object v11

    .line 28
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v10, v11}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->permissionSnapshotJson(Landroid/content/Context;)Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object v11

    .line 35
    invoke-direct {v9, v11}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    new-instance v11, Lorg/json/JSONObject;

    .line 39
    .line 40
    invoke-virtual {v1}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 41
    .line 42
    .line 43
    move-result-object v12

    .line 44
    invoke-virtual {v12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v10, v12}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->debugInfoJson(Landroid/content/Context;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v12

    .line 51
    invoke-direct {v11, v12}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    new-instance v12, Lorg/json/JSONArray;

    .line 55
    .line 56
    invoke-virtual {v10}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->pendingCardsJson()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object v10

    .line 60
    invoke-direct {v12, v10}, Lorg/json/JSONArray;-><init>(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    new-instance v10, Lorg/json/JSONObject;

    .line 64
    .line 65
    invoke-direct {v10}, Lorg/json/JSONObject;-><init>()V

    .line 66
    .line 67
    .line 68
    const/4 v13, 0x0

    .line 69
    invoke-virtual {v9, v7, v13}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 70
    .line 71
    .line 72
    move-result v14

    .line 73
    invoke-virtual {v10, v7, v14}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 74
    .line 75
    .line 76
    move-result-object v7

    .line 77
    const-string v10, "soundEnabled"

    .line 78
    .line 79
    sget-object v14, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 80
    .line 81
    invoke-virtual {v7, v10, v14}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 82
    .line 83
    .line 84
    move-result-object v7

    .line 85
    const-string v10, "lockscreenEnabled"

    .line 86
    .line 87
    invoke-virtual {v7, v10, v14}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 88
    .line 89
    .line 90
    move-result-object v7

    .line 91
    const-string v10, "alertEnabled"

    .line 92
    .line 93
    invoke-virtual {v7, v10, v14}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 94
    .line 95
    .line 96
    move-result-object v7

    .line 97
    const-string v10, "notificationCenterEnabled"

    .line 98
    .line 99
    invoke-virtual {v7, v10, v14}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 100
    .line 101
    .line 102
    move-result-object v7

    .line 103
    invoke-virtual {v9, v6}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 104
    .line 105
    .line 106
    move-result-object v9

    .line 107
    if-nez v9, :cond_0

    .line 108
    .line 109
    new-instance v9, Lorg/json/JSONArray;

    .line 110
    .line 111
    invoke-direct {v9}, Lorg/json/JSONArray;-><init>()V

    .line 112
    .line 113
    .line 114
    :cond_0
    new-instance v10, Lorg/json/JSONArray;

    .line 115
    .line 116
    invoke-direct {v10}, Lorg/json/JSONArray;-><init>()V

    .line 117
    .line 118
    .line 119
    invoke-virtual {v9}, Lorg/json/JSONArray;->length()I

    .line 120
    .line 121
    .line 122
    move-result v14
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 123
    move v15, v13

    .line 124
    :goto_0
    const-string v13, "vibrates"

    .line 125
    .line 126
    const-string v2, "hasSound"

    .line 127
    .line 128
    move-object/from16 v16, v6

    .line 129
    .line 130
    const-string v6, "id"

    .line 131
    .line 132
    if-ge v15, v14, :cond_2

    .line 133
    .line 134
    move/from16 v17, v14

    .line 135
    .line 136
    :try_start_1
    invoke-virtual {v9, v15}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 137
    .line 138
    .line 139
    move-result-object v14

    .line 140
    if-nez v14, :cond_1

    .line 141
    .line 142
    move-object/from16 v19, v7

    .line 143
    .line 144
    move/from16 v18, v15

    .line 145
    .line 146
    goto :goto_1

    .line 147
    :cond_1
    move/from16 v18, v15

    .line 148
    .line 149
    new-instance v15, Lorg/json/JSONObject;

    .line 150
    .line 151
    invoke-direct {v15}, Lorg/json/JSONObject;-><init>()V

    .line 152
    .line 153
    .line 154
    move-object/from16 v19, v7

    .line 155
    .line 156
    invoke-virtual {v14, v6, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 157
    .line 158
    .line 159
    move-result-object v7

    .line 160
    invoke-virtual {v15, v6, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 161
    .line 162
    .line 163
    move-result-object v6

    .line 164
    invoke-static {v14, v5}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableInt(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 165
    .line 166
    .line 167
    move-result-object v7

    .line 168
    invoke-virtual {v6, v5, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 169
    .line 170
    .line 171
    move-result-object v6

    .line 172
    invoke-static {v14, v4}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableInt(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 173
    .line 174
    .line 175
    move-result-object v7

    .line 176
    invoke-virtual {v6, v4, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 177
    .line 178
    .line 179
    move-result-object v6

    .line 180
    invoke-static {v14, v2}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableBool(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 181
    .line 182
    .line 183
    move-result-object v7

    .line 184
    invoke-virtual {v6, v2, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 185
    .line 186
    .line 187
    move-result-object v2

    .line 188
    invoke-static {v14, v13}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableBool(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 189
    .line 190
    .line 191
    move-result-object v6

    .line 192
    invoke-virtual {v2, v13, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 193
    .line 194
    .line 195
    move-result-object v2

    .line 196
    invoke-virtual {v10, v2}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 197
    .line 198
    .line 199
    :goto_1
    add-int/lit8 v15, v18, 0x1

    .line 200
    .line 201
    move-object/from16 v6, v16

    .line 202
    .line 203
    move/from16 v14, v17

    .line 204
    .line 205
    move-object/from16 v7, v19

    .line 206
    .line 207
    goto :goto_0

    .line 208
    :cond_2
    move-object/from16 v19, v7

    .line 209
    .line 210
    new-instance v4, Lorg/json/JSONArray;

    .line 211
    .line 212
    invoke-direct {v4}, Lorg/json/JSONArray;-><init>()V

    .line 213
    .line 214
    .line 215
    invoke-virtual {v11, v3}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 216
    .line 217
    .line 218
    move-result-object v5

    .line 219
    if-nez v5, :cond_3

    .line 220
    .line 221
    new-instance v5, Lorg/json/JSONArray;

    .line 222
    .line 223
    invoke-direct {v5}, Lorg/json/JSONArray;-><init>()V

    .line 224
    .line 225
    .line 226
    :cond_3
    invoke-virtual {v5}, Lorg/json/JSONArray;->length()I

    .line 227
    .line 228
    .line 229
    move-result v7

    .line 230
    const/4 v14, 0x0

    .line 231
    :goto_2
    if-ge v14, v7, :cond_4

    .line 232
    .line 233
    invoke-virtual {v5, v14}, Lorg/json/JSONArray;->opt(I)Ljava/lang/Object;

    .line 234
    .line 235
    .line 236
    move-result-object v15

    .line 237
    invoke-virtual {v15}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 238
    .line 239
    .line 240
    move-result-object v15

    .line 241
    invoke-virtual {v4, v15}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 242
    .line 243
    .line 244
    add-int/lit8 v14, v14, 0x1

    .line 245
    .line 246
    goto :goto_2

    .line 247
    :cond_4
    new-instance v5, Lorg/json/JSONArray;

    .line 248
    .line 249
    invoke-direct {v5}, Lorg/json/JSONArray;-><init>()V

    .line 250
    .line 251
    .line 252
    invoke-virtual {v12}, Lorg/json/JSONArray;->length()I

    .line 253
    .line 254
    .line 255
    move-result v7
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 256
    const/4 v14, 0x0

    .line 257
    :goto_3
    const-string v15, "sessionId"

    .line 258
    .line 259
    if-ge v14, v7, :cond_6

    .line 260
    .line 261
    move/from16 v17, v7

    .line 262
    .line 263
    :try_start_2
    invoke-virtual {v12, v14}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 264
    .line 265
    .line 266
    move-result-object v7

    .line 267
    if-nez v7, :cond_5

    .line 268
    .line 269
    move-object/from16 v18, v12

    .line 270
    .line 271
    move/from16 v20, v14

    .line 272
    .line 273
    goto :goto_4

    .line 274
    :cond_5
    move-object/from16 v18, v12

    .line 275
    .line 276
    invoke-virtual {v7, v15, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 277
    .line 278
    .line 279
    move-result-object v12

    .line 280
    move/from16 v20, v14

    .line 281
    .line 282
    new-instance v14, Lorg/json/JSONObject;

    .line 283
    .line 284
    invoke-direct {v14}, Lorg/json/JSONObject;-><init>()V

    .line 285
    .line 286
    .line 287
    invoke-virtual {v14, v6, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 288
    .line 289
    .line 290
    move-result-object v14

    .line 291
    invoke-virtual {v14, v15, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 292
    .line 293
    .line 294
    move-result-object v12

    .line 295
    const-string v14, "deviceId"

    .line 296
    .line 297
    const-string v15, "scopeId"

    .line 298
    .line 299
    invoke-virtual {v7, v15, v8}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 300
    .line 301
    .line 302
    move-result-object v7

    .line 303
    invoke-virtual {v12, v14, v7}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 304
    .line 305
    .line 306
    move-result-object v7

    .line 307
    invoke-virtual {v5, v7}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 308
    .line 309
    .line 310
    :goto_4
    add-int/lit8 v14, v20, 0x1

    .line 311
    .line 312
    move/from16 v7, v17

    .line 313
    .line 314
    move-object/from16 v12, v18

    .line 315
    .line 316
    goto :goto_3

    .line 317
    :cond_6
    new-instance v6, Lorg/json/JSONObject;

    .line 318
    .line 319
    invoke-direct {v6}, Lorg/json/JSONObject;-><init>()V

    .line 320
    .line 321
    .line 322
    const-string v7, "supported"

    .line 323
    .line 324
    const-string v12, "liveSupported"

    .line 325
    .line 326
    const/4 v14, 0x0

    .line 327
    invoke-virtual {v11, v12, v14}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 328
    .line 329
    .line 330
    move-result v12

    .line 331
    invoke-virtual {v6, v7, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;Z)Lorg/json/JSONObject;

    .line 332
    .line 333
    .line 334
    move-result-object v6

    .line 335
    const-string v7, "promoted"

    .line 336
    .line 337
    invoke-virtual {v11, v0}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 338
    .line 339
    .line 340
    move-result v12

    .line 341
    if-eqz v12, :cond_7

    .line 342
    .line 343
    invoke-virtual {v11, v0}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;)Z

    .line 344
    .line 345
    .line 346
    move-result v0

    .line 347
    invoke-static {v0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 348
    .line 349
    .line 350
    move-result-object v0

    .line 351
    goto :goto_5

    .line 352
    :cond_7
    sget-object v0, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 353
    .line 354
    :goto_5
    invoke-virtual {v6, v7, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 355
    .line 356
    .line 357
    move-result-object v0

    .line 358
    const-string v6, "cards"

    .line 359
    .line 360
    invoke-virtual {v0, v6, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 361
    .line 362
    .line 363
    move-result-object v0

    .line 364
    sget-object v5, Lcom/dsh/mobile/KeepAliveModule;->lastDeliveredSample:Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;

    .line 365
    .line 366
    if-eqz v5, :cond_8

    .line 367
    .line 368
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getKind()Ljava/lang/String;

    .line 369
    .line 370
    .line 371
    move-result-object v6

    .line 372
    invoke-direct {v1, v9, v6}, Lcom/dsh/mobile/KeepAliveModule;->channelFor(Lorg/json/JSONArray;Ljava/lang/String;)Lorg/json/JSONObject;

    .line 373
    .line 374
    .line 375
    move-result-object v6

    .line 376
    goto :goto_6

    .line 377
    :cond_8
    const/4 v6, 0x0

    .line 378
    :goto_6
    if-nez v5, :cond_9

    .line 379
    .line 380
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 381
    .line 382
    goto :goto_7

    .line 383
    :cond_9
    new-instance v7, Lorg/json/JSONObject;

    .line 384
    .line 385
    invoke-direct {v7}, Lorg/json/JSONObject;-><init>()V

    .line 386
    .line 387
    .line 388
    const-string v9, "kind"

    .line 389
    .line 390
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getKind()Ljava/lang/String;

    .line 391
    .line 392
    .line 393
    move-result-object v11

    .line 394
    invoke-virtual {v7, v9, v11}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 395
    .line 396
    .line 397
    move-result-object v7

    .line 398
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getSessionId()Ljava/lang/String;

    .line 399
    .line 400
    .line 401
    move-result-object v9

    .line 402
    invoke-virtual {v7, v15, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 403
    .line 404
    .line 405
    move-result-object v7

    .line 406
    const-string v9, "title"

    .line 407
    .line 408
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getTitle()Ljava/lang/String;

    .line 409
    .line 410
    .line 411
    move-result-object v11

    .line 412
    invoke-virtual {v7, v9, v11}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 413
    .line 414
    .line 415
    move-result-object v7

    .line 416
    const-string v9, "body"

    .line 417
    .line 418
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getBody()Ljava/lang/String;

    .line 419
    .line 420
    .line 421
    move-result-object v11

    .line 422
    invoke-virtual {v7, v9, v11}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 423
    .line 424
    .line 425
    move-result-object v7

    .line 426
    const-string v9, "at"

    .line 427
    .line 428
    invoke-virtual {v5}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;->getAt()J

    .line 429
    .line 430
    .line 431
    move-result-wide v11

    .line 432
    invoke-virtual {v7, v9, v11, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 433
    .line 434
    .line 435
    move-result-object v5

    .line 436
    const-string v7, "sound"

    .line 437
    .line 438
    if-eqz v6, :cond_a

    .line 439
    .line 440
    invoke-static {v6, v2}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableBool(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 441
    .line 442
    .line 443
    move-result-object v2

    .line 444
    if-nez v2, :cond_b

    .line 445
    .line 446
    :cond_a
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 447
    .line 448
    :cond_b
    invoke-virtual {v5, v7, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 449
    .line 450
    .line 451
    move-result-object v2

    .line 452
    const-string v5, "vibration"

    .line 453
    .line 454
    if-eqz v6, :cond_c

    .line 455
    .line 456
    invoke-static {v6, v13}, Lcom/dsh/mobile/KeepAliveModule;->getNotificationSnapshot$nullableBool(Lorg/json/JSONObject;Ljava/lang/String;)Ljava/lang/Object;

    .line 457
    .line 458
    .line 459
    move-result-object v6

    .line 460
    if-nez v6, :cond_d

    .line 461
    .line 462
    :cond_c
    sget-object v6, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 463
    .line 464
    :cond_d
    invoke-virtual {v2, v5, v6}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 465
    .line 466
    .line 467
    move-result-object v2

    .line 468
    :goto_7
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 469
    .line 470
    .line 471
    new-instance v5, Lorg/json/JSONArray;

    .line 472
    .line 473
    invoke-direct {v5}, Lorg/json/JSONArray;-><init>()V

    .line 474
    .line 475
    .line 476
    const-string v6, "\u5b89\u5353\u65e0\u7cfb\u7edf\u7ea7\u58f0\u97f3/\u9501\u5c4f/\u6a2a\u5e45/\u901a\u77e5\u4e2d\u5fc3\u603b\u5f00\u5173\uff0cpermission \u5bf9\u5e94\u683c\u4e3a null\uff1b\u6e20\u9053\u5b9e\u9645\u8bbe\u7f6e\u89c1 channels"

    .line 477
    .line 478
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 479
    .line 480
    .line 481
    move-result-object v5

    .line 482
    const-string v6, "activeIds \u6765\u81ea\u901a\u77e5\u680f\u73b0\u5b58\u901a\u77e5\uff0c\u6570\u5b57 id \u5df2\u8f6c\u6210\u5b57\u7b26\u4e32\uff1b\u5176\u4f59\u5e73\u53f0\u65e0\u516c\u5f00\u63a5\u53e3\uff0c\u8bb0\u7a7a\u6570\u7ec4"

    .line 483
    .line 484
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 485
    .line 486
    .line 487
    move-result-object v5

    .line 488
    const-string v6, "promoted \u590d\u7528\u771f\u901a\u77e5\u56de\u67e5\u7ed3\u8bba\uff1bfalse \u4e5f\u53ef\u80fd\u662f\u5c1a\u672a\u53d1\u8fc7\u771f\u901a\u77e5\uff0c\u7cfb\u7edf\u672a\u56de\u67e5"

    .line 489
    .line 490
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 491
    .line 492
    .line 493
    move-result-object v5

    .line 494
    const-string v6, "cards \u53d6\u81ea\u5f85\u5904\u7406\u5361\u7247\u5bf9\u8d26\uff0cdeviceId \u5bf9\u5e94 scopeId"

    .line 495
    .line 496
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 497
    .line 498
    .line 499
    move-result-object v5

    .line 500
    const-string v6, "lastDelivered \u8bb0\u89e6\u53d1\u5165\u53c2\uff0c\u65e0\u7cfb\u7edf\u56de\u6267\uff0c\u4e0d\u4ee3\u8868\u901a\u77e5\u5df2\u5f39\u51fa\uff1bsound/vibration \u662f\u6e20\u9053\u9884\u671f\u503c\uff0c\u7cfb\u7edf\u64ad\u653e\uff0cApp \u65e0\u6cd5\u786e\u8bc1\u5b9e\u9645\u54cd\u94c3/\u9707\u52a8"

    .line 501
    .line 502
    invoke-virtual {v5, v6}, Lorg/json/JSONArray;->put(Ljava/lang/Object;)Lorg/json/JSONArray;

    .line 503
    .line 504
    .line 505
    move-result-object v5

    .line 506
    new-instance v6, Lorg/json/JSONObject;

    .line 507
    .line 508
    invoke-direct {v6}, Lorg/json/JSONObject;-><init>()V

    .line 509
    .line 510
    .line 511
    const-string v7, "platform"

    .line 512
    .line 513
    const-string v9, "android"

    .line 514
    .line 515
    invoke-virtual {v6, v7, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 516
    .line 517
    .line 518
    move-result-object v6

    .line 519
    const-string v7, "capturedAt"

    .line 520
    .line 521
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 522
    .line 523
    .line 524
    move-result-wide v11

    .line 525
    invoke-virtual {v6, v7, v11, v12}, Lorg/json/JSONObject;->put(Ljava/lang/String;J)Lorg/json/JSONObject;

    .line 526
    .line 527
    .line 528
    move-result-object v6

    .line 529
    const-string v7, "permission"

    .line 530
    .line 531
    move-object/from16 v9, v19

    .line 532
    .line 533
    invoke-virtual {v6, v7, v9}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 534
    .line 535
    .line 536
    move-result-object v6

    .line 537
    move-object/from16 v7, v16

    .line 538
    .line 539
    invoke-virtual {v6, v7, v10}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 540
    .line 541
    .line 542
    move-result-object v6

    .line 543
    invoke-virtual {v6, v3, v4}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 544
    .line 545
    .line 546
    move-result-object v3

    .line 547
    const-string v4, "live"

    .line 548
    .line 549
    invoke-virtual {v3, v4, v0}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 550
    .line 551
    .line 552
    move-result-object v0

    .line 553
    const-string v3, "lastDelivered"

    .line 554
    .line 555
    invoke-virtual {v0, v3, v2}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 556
    .line 557
    .line 558
    move-result-object v0

    .line 559
    const-string v2, "notes"

    .line 560
    .line 561
    invoke-virtual {v0, v2, v5}, Lorg/json/JSONObject;->put(Ljava/lang/String;Ljava/lang/Object;)Lorg/json/JSONObject;

    .line 562
    .line 563
    .line 564
    move-result-object v0

    .line 565
    invoke-virtual {v0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 566
    .line 567
    .line 568
    move-result-object v0
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 569
    move-object/from16 v2, p1

    .line 570
    .line 571
    :try_start_3
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 572
    .line 573
    .line 574
    return-void

    .line 575
    :catchall_0
    move-exception v0

    .line 576
    goto :goto_8

    .line 577
    :catchall_1
    move-exception v0

    .line 578
    move-object/from16 v2, p1

    .line 579
    .line 580
    :goto_8
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 581
    .line 582
    .line 583
    move-result-object v0

    .line 584
    if-eqz v0, :cond_e

    .line 585
    .line 586
    move-object v8, v0

    .line 587
    :cond_e
    const-string v0, "\u5feb\u7167\u8bfb\u53d6\u5931\u8d25\uff1a"

    .line 588
    .line 589
    invoke-virtual {v0, v8}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 590
    .line 591
    .line 592
    move-result-object v0

    .line 593
    invoke-direct {v1, v0}, Lcom/dsh/mobile/KeepAliveModule;->emptySnapshot(Ljava/lang/String;)Ljava/lang/String;

    .line 594
    .line 595
    .line 596
    move-result-object v0

    .line 597
    invoke-interface {v2, v0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 598
    .line 599
    .line 600
    return-void
.end method

.method public final getPendingCards(Lcom/facebook/react/bridge/Promise;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->pendingCardsJson()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object p0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    goto :goto_0

    .line 11
    :catchall_0
    const-string p0, "[]"

    .line 12
    .line 13
    :goto_0
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final getPermissionSnapshot(Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    # Make the actual alert channels available before the first task finishes.
    invoke-static {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->access$ensureChannels(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;)V

    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->permissionSnapshotJson(Landroid/content/Context;)Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    return-void

    .line 21
    :catchall_0
    move-exception p0

    .line 22
    const-string v0, "PERMISSION_SNAPSHOT_FAILED"

    .line 23
    .line 24
    invoke-interface {p1, v0, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public final notifyDone(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    const/4 v5, 0x0

    .line 17
    move-object v2, p1

    .line 18
    move-object v3, p2

    .line 19
    move-object v4, p3

    .line 20
    invoke-virtual/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyDone(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final notifyFeedbackReply(Ljava/lang/String;Ljava/lang/String;)V
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    const/4 v4, 0x0

    .line 17
    const/4 v5, 0x0

    .line 18
    move-object v2, p1

    .line 19
    move-object v3, p2

    .line 20
    invoke-virtual/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->notifyDone(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final notifyTaskEventAfter(Ljava/lang/String;DLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V
    .locals 7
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
    new-instance v0, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;

    .line 8
    .line 9
    const-string v1, ""

    .line 10
    .line 11
    if-nez p6, :cond_0

    .line 12
    .line 13
    move-object v3, v1

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move-object v3, p6

    .line 16
    :goto_0
    if-nez p7, :cond_1

    .line 17
    .line 18
    move-object v4, v1

    .line 19
    goto :goto_1

    .line 20
    :cond_1
    move-object v4, p7

    .line 21
    :goto_1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 22
    .line 23
    .line 24
    move-result-wide v5

    .line 25
    move-object v1, p1

    .line 26
    move-object v2, p4

    .line 27
    invoke-direct/range {v0 .. v6}, Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;J)V

    .line 28
    .line 29
    .line 30
    sput-object v0, Lcom/dsh/mobile/KeepAliveModule;->lastDeliveredSample:Lcom/dsh/mobile/KeepAliveModule$Companion$DeliveredSample;

    .line 31
    .line 32
    const-wide/high16 v3, 0x3ff0000000000000L    # 1.0

    .line 33
    .line 34
    cmpg-double p1, p2, v3

    .line 35
    .line 36
    if-gez p1, :cond_2

    .line 37
    .line 38
    move-wide p2, v3

    .line 39
    :cond_2
    const-wide v3, 0x408f400000000000L    # 1000.0

    .line 40
    .line 41
    .line 42
    .line 43
    .line 44
    mul-double/2addr p2, v3

    .line 45
    double-to-long v3, p2

    .line 46
    new-instance v0, Landroid/os/Handler;

    .line 47
    .line 48
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 49
    .line 50
    .line 51
    move-result-object p1

    .line 52
    invoke-direct {v0, p1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 53
    .line 54
    .line 55
    move-object p1, p0

    .line 56
    new-instance p0, Lx00;

    .line 57
    .line 58
    move-object p4, p5

    .line 59
    move-object p5, p6

    .line 60
    move-object p6, p7

    .line 61
    const/4 p7, 0x2

    .line 62
    move-object p2, v1

    .line 63
    move-object p3, v2

    .line 64
    invoke-direct/range {p0 .. p7}, Lx00;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 65
    .line 66
    .line 67
    invoke-virtual {v0, p0, v3, v4}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 68
    .line 69
    .line 70
    return-void
.end method

.method public final openPermissionSettings(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    if-nez p2, :cond_0

    .line 17
    .line 18
    const-string p2, ""

    .line 19
    .line 20
    :cond_0
    invoke-virtual {v0, p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->openPermissionSettings(Landroid/content/Context;Ljava/lang/String;Ljava/lang/String;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    invoke-interface {p3, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 29
    .line 30
    .line 31
    return-void
.end method

.method public final prepareLiveCard(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->applyLiveStyle(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final probePromotion(Lcom/facebook/react/bridge/Promise;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v1, Lv80;

    .line 14
    .line 15
    const/4 v2, 0x2

    .line 16
    invoke-direct {v1, p1, v2}, Lv80;-><init>(Lcom/facebook/react/bridge/Promise;B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0, p0, v1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->probePromotion(Landroid/content/Context;Lkotlin/jvm/functions/Function1;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 20
    .line 21
    .line 22
    return-void

    .line 23
    :catchall_0
    sget-object p0, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 24
    .line 25
    invoke-interface {p1, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method public final setActiveSession(Ljava/lang/String;Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    const-string v0, ""

    .line 4
    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    move-object p1, v0

    .line 8
    :cond_0
    if-nez p2, :cond_1

    .line 9
    .line 10
    move-object p2, v0

    .line 11
    :cond_1
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setActiveSession(Ljava/lang/String;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final setAppForeground(Z)V
    .locals 6
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setForeground(Z)V

    .line 4
    .line 5
    .line 6
    if-eqz p1, :cond_0

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const/4 v4, 0x4

    .line 16
    const/4 v5, 0x0

    .line 17
    const/4 v2, 0x1

    .line 18
    const/4 v3, 0x0

    .line 19
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->restoreFromStore$default(Lcom/dsh/mobile/TaskKeepAliveService$Companion;Landroid/content/Context;ZLsy0;ILjava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public final setDebugIslandCycle(Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object p0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setDebugIslandCycle(Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final setLanguage(Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {v0, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setLanguage(Landroid/content/Context;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final setLiveUpdateEnabled(Z)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->setLiveUpdateEnabled(Landroid/content/Context;Z)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final startTaskMonitor(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    :try_start_0
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p0, p1}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->start(Landroid/content/Context;Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :catch_0
    move-exception p0

    .line 25
    const-string p1, "TASK_MONITOR_START_FAILED"

    .line 26
    .line 27
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 28
    .line 29
    .line 30
    return-void
.end method

.method public final stopTaskMonitor()V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    sget-object v0, Lcom/dsh/mobile/TaskKeepAliveService;->Companion:Lcom/dsh/mobile/TaskKeepAliveService$Companion;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p0}, Lcom/dsh/mobile/TaskKeepAliveService$Companion;->stop(Landroid/content/Context;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method
