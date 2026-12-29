.class public final Lcom/dsh/mobile/VoiceOnDeviceModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/VoiceOnDeviceModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/VoiceOnDeviceModule$Companion;

.field public static final EVENT_ERROR:Ljava/lang/String; = "dsh.voice.ondevice.error"

.field public static final EVENT_FINAL:Ljava/lang/String; = "dsh.voice.ondevice.final"

.field public static final EVENT_PARTIAL:Ljava/lang/String; = "dsh.voice.ondevice.partial"

.field private static final MAX_PENDING_PACKETS:I = 0x140


# instance fields
.field private final engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

.field private final main:Landroid/os/Handler;

.field private final pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

.field private volatile session:Lcom/dsh/mobile/VoiceStreamSession;

.field private volatile vadSession:Lcom/dsh/mobile/VadSession;

.field private final worker:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/VoiceOnDeviceModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/VoiceOnDeviceModule;->Companion:Lcom/dsh/mobile/VoiceOnDeviceModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 8
    .line 9
    invoke-direct {p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 13
    .line 14
    new-instance p1, Landroid/os/Handler;

    .line 15
    .line 16
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->main:Landroid/os/Handler;

    .line 24
    .line 25
    new-instance p1, Ln2;

    .line 26
    .line 27
    const/16 v0, 0x8

    .line 28
    .line 29
    invoke-direct {p1, v0}, Ln2;-><init>(B)V

    .line 30
    .line 31
    .line 32
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    iput-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 37
    .line 38
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 39
    .line 40
    const/4 v0, 0x0

    .line 41
    invoke-direct {p1, v0}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 45
    .line 46
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p1, p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->startStream$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->punctuate$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->unloadModel$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final cancelStream$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->cancelStream(Lcom/dsh/mobile/VoiceStreamSession;)V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 12
    .line 13
    :cond_0
    const-string p0, "cancelled"

    .line 14
    .line 15
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 16
    .line 17
    invoke-static {p0, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    return-object p0
.end method

.method public static synthetic d(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VoiceStreamSession;[F)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->feedPcm$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VoiceStreamSession;[F)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final detectLanguage$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->detectLanguage()Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic e(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->stopVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->main:Landroid/os/Handler;

    .line 16
    .line 17
    new-instance v1, Ljc;

    .line 18
    .line 19
    const/4 v2, 0x3

    .line 20
    invoke-direct {v1, v0, p1, p2, v2}, Ljc;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;B)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 24
    .line 25
    .line 26
    return-void
.end method

.method private static final emit$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 15
    .line 16
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private static final enrollSpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->enrollSpeaker(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic f(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/VoiceOnDeviceModule;->identifySpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final feedPcm$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VoiceStreamSession;[F)V
    .locals 7

    .line 1
    const-string v0, "streamId"

    .line 2
    .line 3
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 4
    .line 5
    if-ne v1, p1, :cond_5

    .line 6
    .line 7
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 8
    .line 9
    invoke-virtual {v1, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->feed(Lcom/dsh/mobile/VoiceStreamSession;[F)Lcom/dsh/mobile/VoiceFeedResult;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    invoke-virtual {p2}, Lcom/dsh/mobile/VoiceFeedResult;->getFinals()Ljava/util/List;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 22
    .line 23
    .line 24
    move-result v2
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    const-string v3, "text"

    .line 26
    .line 27
    if-eqz v2, :cond_0

    .line 28
    .line 29
    :try_start_1
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    check-cast v2, Ljava/lang/String;

    .line 34
    .line 35
    const-string v4, "dsh.voice.ondevice.final"

    .line 36
    .line 37
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 38
    .line 39
    .line 40
    move-result-object v5

    .line 41
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getId()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v6

    .line 45
    invoke-interface {v5, v0, v6}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    invoke-interface {v5, v3, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 49
    .line 50
    .line 51
    const-string v2, "lang"

    .line 52
    .line 53
    iget-object v3, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 54
    .line 55
    invoke-virtual {v3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->currentLang()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    invoke-interface {v5, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    invoke-direct {p0, v4, v5}, Lcom/dsh/mobile/VoiceOnDeviceModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 63
    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_0
    invoke-virtual {p2}, Lcom/dsh/mobile/VoiceFeedResult;->getPartial()Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object p2

    .line 70
    if-eqz p2, :cond_5

    .line 71
    .line 72
    const-string v1, "dsh.voice.ondevice.partial"

    .line 73
    .line 74
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 75
    .line 76
    .line 77
    move-result-object v2

    .line 78
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getId()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v4

    .line 82
    invoke-interface {v2, v0, v4}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    invoke-interface {v2, v3, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 86
    .line 87
    .line 88
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 89
    .line 90
    .line 91
    goto :goto_2

    .line 92
    :catchall_0
    move-exception p2

    .line 93
    :try_start_2
    instance-of v1, p2, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 94
    .line 95
    const/4 v2, 0x0

    .line 96
    if-eqz v1, :cond_1

    .line 97
    .line 98
    move-object v1, p2

    .line 99
    check-cast v1, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 100
    .line 101
    goto :goto_1

    .line 102
    :cond_1
    move-object v1, v2

    .line 103
    :goto_1
    if-eqz v1, :cond_2

    .line 104
    .line 105
    invoke-virtual {v1}, Lcom/dsh/mobile/VoiceOnDeviceException;->getCode()Ljava/lang/String;

    .line 106
    .line 107
    .line 108
    move-result-object v1

    .line 109
    if-nez v1, :cond_3

    .line 110
    .line 111
    :cond_2
    const-string v1, "voice_ondevice_failed"

    .line 112
    .line 113
    :cond_3
    const-string v3, "dsh.voice.ondevice.error"

    .line 114
    .line 115
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 116
    .line 117
    .line 118
    move-result-object v4

    .line 119
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceStreamSession;->getId()Ljava/lang/String;

    .line 120
    .line 121
    .line 122
    move-result-object p1

    .line 123
    invoke-interface {v4, v0, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 124
    .line 125
    .line 126
    const-string p1, "code"

    .line 127
    .line 128
    invoke-interface {v4, p1, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 129
    .line 130
    .line 131
    const-string p1, "message"

    .line 132
    .line 133
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 134
    .line 135
    .line 136
    move-result-object v0

    .line 137
    if-nez v0, :cond_4

    .line 138
    .line 139
    invoke-virtual {p2}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 140
    .line 141
    .line 142
    move-result-object v0

    .line 143
    :cond_4
    invoke-interface {v4, p1, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 144
    .line 145
    .line 146
    invoke-direct {p0, v3, v4}, Lcom/dsh/mobile/VoiceOnDeviceModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 147
    .line 148
    .line 149
    iput-object v2, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 150
    .line 151
    :cond_5
    :goto_2
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 152
    .line 153
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :catchall_1
    move-exception p1

    .line 158
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 159
    .line 160
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicInteger;->decrementAndGet()I

    .line 161
    .line 162
    .line 163
    throw p1
.end method

.method private static final feedVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VadSession;[F)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 6
    .line 7
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->feedVadSession(Lcom/dsh/mobile/VadSession;[F)Lcom/dsh/mobile/VadFeedResult;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Lcom/dsh/mobile/VadFeedResult;->getSpeech()Z

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    new-instance p2, Li12;

    .line 20
    .line 21
    const-string v0, "speech"

    .line 22
    .line 23
    invoke-direct {p2, v0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p0}, Lcom/dsh/mobile/VadFeedResult;->getSegmentEnded()Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    invoke-static {p1}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 31
    .line 32
    .line 33
    move-result-object p1

    .line 34
    new-instance v0, Li12;

    .line 35
    .line 36
    const-string v1, "segmentEnded"

    .line 37
    .line 38
    invoke-direct {v0, v1, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p0}, Lcom/dsh/mobile/VadFeedResult;->getMs()I

    .line 42
    .line 43
    .line 44
    move-result p0

    .line 45
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    new-instance p1, Li12;

    .line 50
    .line 51
    const-string v1, "ms"

    .line 52
    .line 53
    invoke-direct {p1, v1, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    filled-new-array {p2, v0, p1}, [Li12;

    .line 57
    .line 58
    .line 59
    move-result-object p0

    .line 60
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 61
    .line 62
    .line 63
    move-result-object p0

    .line 64
    return-object p0

    .line 65
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 66
    .line 67
    const-string p1, "voice_ondevice_session_missing"

    .line 68
    .line 69
    const-string p2, "VAD \u4f1a\u8bdd\u5df2\u7ecf\u7ed3\u675f"

    .line 70
    .line 71
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    throw p0
.end method

.method public static synthetic g(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->worker$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final getStatus$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->status()Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public static synthetic h(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p1, p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->loadModel$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic i(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/VoiceOnDeviceModule;Lsy0;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/VoiceOnDeviceModule;Lsy0;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final identifySpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    double-to-float p2, p2

    .line 4
    const/4 p3, 0x0

    .line 5
    const/high16 v0, 0x3f800000    # 1.0f

    .line 6
    .line 7
    invoke-static {p2, p3, v0}, Lhw3;->b(FFF)F

    .line 8
    .line 9
    .line 10
    move-result p2

    .line 11
    invoke-virtual {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->identifySpeaker(Ljava/lang/String;F)Ljava/util/Map;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public static synthetic j(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;D)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/dsh/mobile/VoiceOnDeviceModule;->verifySpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;D)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->startVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic l(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VadSession;[F)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->feedVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Lcom/dsh/mobile/VadSession;[F)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final loadModel$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 4

    .line 1
    invoke-static {p0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const-string p0, "{}"

    .line 8
    .line 9
    :cond_0
    new-instance v0, Lorg/json/JSONObject;

    .line 10
    .line 11
    invoke-direct {v0, p0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const-string p0, "type"

    .line 15
    .line 16
    invoke-virtual {v0, p0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    invoke-static {p0}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const-string v1, "dir"

    .line 32
    .line 33
    invoke-virtual {v0, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v1

    .line 48
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-eqz v2, :cond_2

    .line 53
    .line 54
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    if-eqz v2, :cond_1

    .line 59
    .line 60
    iget-object p1, p1, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 61
    .line 62
    const-string v2, "numThreads"

    .line 63
    .line 64
    const/4 v3, 0x0

    .line 65
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;I)I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    const-string v3, "language"

    .line 70
    .line 71
    invoke-virtual {v0, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 76
    .line 77
    .line 78
    invoke-virtual {p1, p0, v1, v2, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->loadModel(Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;)Ljava/util/Map;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    return-object p0

    .line 83
    :cond_1
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 84
    .line 85
    const-string p1, "voice_ondevice_model_missing"

    .line 86
    .line 87
    const-string v0, "\u7f3a dir"

    .line 88
    .line 89
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    throw p0

    .line 93
    :cond_2
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 94
    .line 95
    const-string p1, "voice_ondevice_unsupported"

    .line 96
    .line 97
    const-string v0, "\u7f3a type"

    .line 98
    .line 99
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 100
    .line 101
    .line 102
    throw p0
.end method

.method public static synthetic m(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->enrollSpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic n(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->getStatus$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic o(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->emit$lambda$0(Lcom/facebook/react/bridge/ReactApplicationContext;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic p(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->stopStream$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final punctuate$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->punctuate(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string p1, "text"

    .line 8
    .line 9
    invoke-static {p1, p0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    return-object p0
.end method

.method public static synthetic q(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->cancelStream$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic r(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->detectLanguage$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/Promise;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    new-instance v1, Li72;

    .line 4
    .line 5
    const/16 v2, 0xa

    .line 6
    .line 7
    invoke-direct {v1, p1, p0, p2, v2}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private static final runOnWorker$lambda$0(Lcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/VoiceOnDeviceModule;Lsy0;)V
    .locals 1

    .line 1
    :try_start_0
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p2

    .line 5
    invoke-direct {p1, p2}, Lcom/dsh/mobile/VoiceOnDeviceModule;->toBridgeValue(Ljava/lang/Object;)Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V
    :try_end_0
    .catch Lcom/dsh/mobile/VoiceOnDeviceException; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    .line 11
    .line 12
    return-void

    .line 13
    :catchall_0
    move-exception p1

    .line 14
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    if-nez p2, :cond_0

    .line 19
    .line 20
    invoke-virtual {p1}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    :cond_0
    const-string p1, "voice_ondevice_failed"

    .line 25
    .line 26
    invoke-interface {p0, p1, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :catch_0
    move-exception p1

    .line 31
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceOnDeviceException;->getCode()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    if-nez v0, :cond_1

    .line 40
    .line 41
    invoke-virtual {p1}, Lcom/dsh/mobile/VoiceOnDeviceException;->getCode()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    :cond_1
    invoke-interface {p0, p2, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    :goto_0
    return-void
.end method

.method public static synthetic s(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->transcribeFile$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final startStream$lambda$0(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 4

    .line 1
    invoke-static {p0}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    const-string p0, "{}"

    .line 8
    .line 9
    :cond_0
    new-instance v0, Lorg/json/JSONObject;

    .line 10
    .line 11
    invoke-direct {v0, p0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    iget-object p0, p1, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 15
    .line 16
    const-string v1, "lang"

    .line 17
    .line 18
    const-string v2, "auto"

    .line 19
    .line 20
    invoke-virtual {v0, v1, v2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    const-string v2, "punctuate"

    .line 28
    .line 29
    const/4 v3, 0x1

    .line 30
    invoke-virtual {v0, v2, v3}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    invoke-virtual {p0, v1, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->startStream(Ljava/lang/String;Z)Lcom/dsh/mobile/VoiceStreamSession;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    iput-object p0, p1, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 39
    .line 40
    const-string p1, "streamId"

    .line 41
    .line 42
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceStreamSession;->getId()Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p0

    .line 46
    invoke-static {p1, p0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    return-object p0
.end method

.method private static final startVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->startVadSession()Lcom/dsh/mobile/VadSession;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 12
    .line 13
    const-string p0, "sessionId"

    .line 14
    .line 15
    invoke-virtual {v0}, Lcom/dsh/mobile/VadSession;->getId()Ljava/lang/String;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    invoke-static {p0, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    return-object p0

    .line 27
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 28
    .line 29
    const-string v0, "voice_ondevice_busy"

    .line 30
    .line 31
    const-string v1, "\u7aef\u4fa7\u8bc6\u522b\u6b63\u5728\u5360\u7528 VAD \u68c0\u6d4b\u5668\uff0c\u5148\u7ed3\u675f\u5f53\u524d\u4f1a\u8bdd\u518d\u8d77 VAD"

    .line 32
    .line 33
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    throw p0
.end method

.method private static final stopStream$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x0

    .line 6
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 7
    .line 8
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->finishStream(Lcom/dsh/mobile/VoiceStreamSession;)Lcom/dsh/mobile/VoiceFinishResult;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceFinishResult;->getText()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    new-instance v1, Li12;

    .line 19
    .line 20
    const-string v2, "text"

    .line 21
    .line 22
    invoke-direct {v1, v2, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 23
    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceFinishResult;->getFinals()Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    new-instance v2, Li12;

    .line 30
    .line 31
    const-string v3, "finals"

    .line 32
    .line 33
    invoke-direct {v2, v3, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {p0}, Lcom/dsh/mobile/VoiceFinishResult;->getLang()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    new-instance v0, Li12;

    .line 41
    .line 42
    const-string v3, "lang"

    .line 43
    .line 44
    invoke-direct {v0, v3, p0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    filled-new-array {v1, v2, v0}, [Li12;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    invoke-static {p0}, Lfp1;->e([Li12;)Ljava/util/Map;

    .line 52
    .line 53
    .line 54
    move-result-object p0

    .line 55
    return-object p0

    .line 56
    :cond_0
    new-instance p0, Lcom/dsh/mobile/VoiceOnDeviceException;

    .line 57
    .line 58
    const-string v0, "voice_ondevice_session_missing"

    .line 59
    .line 60
    const-string v1, "\u6ca1\u6709\u8fdb\u884c\u4e2d\u7684\u6d41\u5f0f\u4f1a\u8bdd"

    .line 61
    .line 62
    invoke-direct {p0, v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceException;-><init>(Ljava/lang/String;Ljava/lang/String;)V

    .line 63
    .line 64
    .line 65
    throw p0
.end method

.method private static final stopVad$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 6
    .line 7
    invoke-virtual {v1, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->stopVadSession(Lcom/dsh/mobile/VadSession;)V

    .line 8
    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 12
    .line 13
    :cond_0
    const-string p0, "stopped"

    .line 14
    .line 15
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 16
    .line 17
    invoke-static {p0, v0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    return-object p0
.end method

.method private final toBridgeValue(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 1

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    const/4 p0, 0x0

    .line 4
    return-object p0

    .line 5
    :cond_0
    instance-of v0, p1, Ljava/lang/String;

    .line 6
    .line 7
    if-nez v0, :cond_4

    .line 8
    .line 9
    instance-of v0, p1, Ljava/lang/Integer;

    .line 10
    .line 11
    if-nez v0, :cond_4

    .line 12
    .line 13
    instance-of v0, p1, Ljava/lang/Long;

    .line 14
    .line 15
    if-nez v0, :cond_4

    .line 16
    .line 17
    instance-of v0, p1, Ljava/lang/Double;

    .line 18
    .line 19
    if-nez v0, :cond_4

    .line 20
    .line 21
    instance-of v0, p1, Ljava/lang/Float;

    .line 22
    .line 23
    if-nez v0, :cond_4

    .line 24
    .line 25
    instance-of v0, p1, Ljava/lang/Boolean;

    .line 26
    .line 27
    if-eqz v0, :cond_1

    .line 28
    .line 29
    return-object p1

    .line 30
    :cond_1
    instance-of v0, p1, Ljava/util/Map;

    .line 31
    .line 32
    if-eqz v0, :cond_2

    .line 33
    .line 34
    check-cast p1, Ljava/util/Map;

    .line 35
    .line 36
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->writableMapOf(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    return-object p0

    .line 41
    :cond_2
    instance-of v0, p1, Ljava/util/List;

    .line 42
    .line 43
    if-eqz v0, :cond_3

    .line 44
    .line 45
    check-cast p1, Ljava/util/List;

    .line 46
    .line 47
    invoke-direct {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->writableArrayOf(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;

    .line 48
    .line 49
    .line 50
    move-result-object p0

    .line 51
    return-object p0

    .line 52
    :cond_3
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object p0

    .line 56
    return-object p0

    .line 57
    :cond_4
    return-object p1
.end method

.method private static final transcribeFile$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    const-string v0, "auto"

    .line 4
    .line 5
    invoke-virtual {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->transcribeFile(Ljava/lang/String;Ljava/lang/String;)Ljava/util/Map;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    return-object p0
.end method

.method private static final unloadModel$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;)Ljava/lang/Object;
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    iget-object v2, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 7
    .line 8
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->cancelStream(Lcom/dsh/mobile/VoiceStreamSession;)V

    .line 9
    .line 10
    .line 11
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 12
    .line 13
    :cond_0
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    const-string v0, "all"

    .line 20
    .line 21
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 22
    .line 23
    .line 24
    move-result v0

    .line 25
    if-nez v0, :cond_1

    .line 26
    .line 27
    const-string v0, "vad"

    .line 28
    .line 29
    invoke-static {p1, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_2

    .line 34
    .line 35
    :cond_1
    iput-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 36
    .line 37
    :cond_2
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 38
    .line 39
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->unloadModel(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    const-string p0, "unloaded"

    .line 43
    .line 44
    invoke-static {p0, p1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    return-object p0
.end method

.method private static final verifySpeaker$lambda$0(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;D)Ljava/lang/Object;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 2
    .line 3
    double-to-float p3, p3

    .line 4
    const/4 p4, 0x0

    .line 5
    const/high16 v0, 0x3f800000    # 1.0f

    .line 6
    .line 7
    invoke-static {p3, p4, v0}, Lhw3;->b(FFF)F

    .line 8
    .line 9
    .line 10
    move-result p3

    .line 11
    invoke-virtual {p0, p1, p2, p3}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->verifySpeaker(Ljava/lang/String;Ljava/lang/String;F)Ljava/util/Map;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method private static final worker$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-voice-ondevice"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method

.method private final writableArrayOf(Ljava/util/List;)Lcom/facebook/react/bridge/WritableArray;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "*>;)",
            "Lcom/facebook/react/bridge/WritableArray;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_9

    .line 14
    .line 15
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    invoke-direct {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->toBridgeValue(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    if-nez v1, :cond_0

    .line 24
    .line 25
    invoke-interface {v0}, Lcom/facebook/react/bridge/WritableArray;->pushNull()V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    instance-of v2, v1, Ljava/lang/String;

    .line 30
    .line 31
    if-eqz v2, :cond_1

    .line 32
    .line 33
    check-cast v1, Ljava/lang/String;

    .line 34
    .line 35
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    goto :goto_0

    .line 39
    :cond_1
    instance-of v2, v1, Ljava/lang/Integer;

    .line 40
    .line 41
    if-eqz v2, :cond_2

    .line 42
    .line 43
    check-cast v1, Ljava/lang/Number;

    .line 44
    .line 45
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 46
    .line 47
    .line 48
    move-result v1

    .line 49
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushInt(I)V

    .line 50
    .line 51
    .line 52
    goto :goto_0

    .line 53
    :cond_2
    instance-of v2, v1, Ljava/lang/Long;

    .line 54
    .line 55
    if-eqz v2, :cond_3

    .line 56
    .line 57
    check-cast v1, Ljava/lang/Number;

    .line 58
    .line 59
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 60
    .line 61
    .line 62
    move-result-wide v1

    .line 63
    long-to-double v1, v1

    .line 64
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    .line 65
    .line 66
    .line 67
    goto :goto_0

    .line 68
    :cond_3
    instance-of v2, v1, Ljava/lang/Float;

    .line 69
    .line 70
    if-eqz v2, :cond_4

    .line 71
    .line 72
    check-cast v1, Ljava/lang/Number;

    .line 73
    .line 74
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 75
    .line 76
    .line 77
    move-result v1

    .line 78
    float-to-double v1, v1

    .line 79
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    .line 80
    .line 81
    .line 82
    goto :goto_0

    .line 83
    :cond_4
    instance-of v2, v1, Ljava/lang/Double;

    .line 84
    .line 85
    if-eqz v2, :cond_5

    .line 86
    .line 87
    check-cast v1, Ljava/lang/Number;

    .line 88
    .line 89
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 90
    .line 91
    .line 92
    move-result-wide v1

    .line 93
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    .line 94
    .line 95
    .line 96
    goto :goto_0

    .line 97
    :cond_5
    instance-of v2, v1, Ljava/lang/Boolean;

    .line 98
    .line 99
    if-eqz v2, :cond_6

    .line 100
    .line 101
    check-cast v1, Ljava/lang/Boolean;

    .line 102
    .line 103
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushBoolean(Z)V

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_6
    instance-of v2, v1, Lcom/facebook/react/bridge/WritableMap;

    .line 112
    .line 113
    if-eqz v2, :cond_7

    .line 114
    .line 115
    check-cast v1, Lcom/facebook/react/bridge/ReadableMap;

    .line 116
    .line 117
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 118
    .line 119
    .line 120
    goto :goto_0

    .line 121
    :cond_7
    instance-of v2, v1, Lcom/facebook/react/bridge/WritableArray;

    .line 122
    .line 123
    if-eqz v2, :cond_8

    .line 124
    .line 125
    check-cast v1, Lcom/facebook/react/bridge/ReadableArray;

    .line 126
    .line 127
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 128
    .line 129
    .line 130
    goto :goto_0

    .line 131
    :cond_8
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object v1

    .line 135
    invoke-interface {v0, v1}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 136
    .line 137
    .line 138
    goto/16 :goto_0

    .line 139
    .line 140
    :cond_9
    return-object v0
.end method

.method private final writableMapOf(Ljava/util/Map;)Lcom/facebook/react/bridge/WritableMap;
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "**>;)",
            "Lcom/facebook/react/bridge/WritableMap;"
        }
    .end annotation

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {p1}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-eqz v1, :cond_a

    .line 18
    .line 19
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    check-cast v1, Ljava/util/Map$Entry;

    .line 24
    .line 25
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    invoke-virtual {v2}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    if-eqz v2, :cond_0

    .line 40
    .line 41
    invoke-direct {p0, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->toBridgeValue(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    if-nez v1, :cond_1

    .line 46
    .line 47
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/WritableMap;->putNull(Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    instance-of v3, v1, Ljava/lang/String;

    .line 52
    .line 53
    if-eqz v3, :cond_2

    .line 54
    .line 55
    check-cast v1, Ljava/lang/String;

    .line 56
    .line 57
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 58
    .line 59
    .line 60
    goto :goto_0

    .line 61
    :cond_2
    instance-of v3, v1, Ljava/lang/Integer;

    .line 62
    .line 63
    if-eqz v3, :cond_3

    .line 64
    .line 65
    check-cast v1, Ljava/lang/Number;

    .line 66
    .line 67
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 68
    .line 69
    .line 70
    move-result v1

    .line 71
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 72
    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_3
    instance-of v3, v1, Ljava/lang/Long;

    .line 76
    .line 77
    if-eqz v3, :cond_4

    .line 78
    .line 79
    check-cast v1, Ljava/lang/Number;

    .line 80
    .line 81
    invoke-virtual {v1}, Ljava/lang/Number;->longValue()J

    .line 82
    .line 83
    .line 84
    move-result-wide v3

    .line 85
    long-to-double v3, v3

    .line 86
    invoke-interface {v0, v2, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 87
    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_4
    instance-of v3, v1, Ljava/lang/Float;

    .line 91
    .line 92
    if-eqz v3, :cond_5

    .line 93
    .line 94
    check-cast v1, Ljava/lang/Number;

    .line 95
    .line 96
    invoke-virtual {v1}, Ljava/lang/Number;->floatValue()F

    .line 97
    .line 98
    .line 99
    move-result v1

    .line 100
    float-to-double v3, v1

    .line 101
    invoke-interface {v0, v2, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 102
    .line 103
    .line 104
    goto :goto_0

    .line 105
    :cond_5
    instance-of v3, v1, Ljava/lang/Double;

    .line 106
    .line 107
    if-eqz v3, :cond_6

    .line 108
    .line 109
    check-cast v1, Ljava/lang/Number;

    .line 110
    .line 111
    invoke-virtual {v1}, Ljava/lang/Number;->doubleValue()D

    .line 112
    .line 113
    .line 114
    move-result-wide v3

    .line 115
    invoke-interface {v0, v2, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 116
    .line 117
    .line 118
    goto :goto_0

    .line 119
    :cond_6
    instance-of v3, v1, Ljava/lang/Boolean;

    .line 120
    .line 121
    if-eqz v3, :cond_7

    .line 122
    .line 123
    check-cast v1, Ljava/lang/Boolean;

    .line 124
    .line 125
    invoke-virtual {v1}, Ljava/lang/Boolean;->booleanValue()Z

    .line 126
    .line 127
    .line 128
    move-result v1

    .line 129
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 130
    .line 131
    .line 132
    goto :goto_0

    .line 133
    :cond_7
    instance-of v3, v1, Lcom/facebook/react/bridge/WritableMap;

    .line 134
    .line 135
    if-eqz v3, :cond_8

    .line 136
    .line 137
    check-cast v1, Lcom/facebook/react/bridge/ReadableMap;

    .line 138
    .line 139
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 140
    .line 141
    .line 142
    goto/16 :goto_0

    .line 143
    .line 144
    :cond_8
    instance-of v3, v1, Lcom/facebook/react/bridge/WritableArray;

    .line 145
    .line 146
    if-eqz v3, :cond_9

    .line 147
    .line 148
    check-cast v1, Lcom/facebook/react/bridge/ReadableArray;

    .line 149
    .line 150
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 151
    .line 152
    .line 153
    goto/16 :goto_0

    .line 154
    .line 155
    :cond_9
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 156
    .line 157
    .line 158
    move-result-object v1

    .line 159
    invoke-interface {v0, v2, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 160
    .line 161
    .line 162
    goto/16 :goto_0

    .line 163
    .line 164
    :cond_a
    return-object v0
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public final cancelStream(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lu83;

    .line 5
    .line 6
    const/4 v1, 0x1

    .line 7
    invoke-direct {v0, p0, v1}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final detectLanguage(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    new-instance p1, Lu83;

    .line 8
    .line 9
    const/4 v0, 0x2

    .line 10
    invoke-direct {p1, p0, v0}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final enrollSpeaker(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Ls61;

    .line 11
    .line 12
    const/16 v1, 0x8

    .line 13
    .line 14
    invoke-direct {v0, p0, p1, p2, v1}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, p3, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final feedPcm(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 7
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
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->session:Lcom/dsh/mobile/VoiceStreamSession;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string p0, "voice_ondevice_session_missing"

    .line 12
    .line 13
    const-string p1, "\u6ca1\u6709\u8fdb\u884c\u4e2d\u7684\u6d41\u5f0f\u4f1a\u8bdd"

    .line 14
    .line 15
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    const/16 v2, 0x140

    .line 26
    .line 27
    if-lt v1, v2, :cond_1

    .line 28
    .line 29
    const-string p0, "voice_ondevice_busy"

    .line 30
    .line 31
    const-string p1, "\u7aef\u4fa7\u8bc6\u522b\u8ddf\u4e0d\u4e0a\uff0c\u5df2\u4e22\u5f03\u8fd9\u4e00\u5305"

    .line 32
    .line 33
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 38
    .line 39
    const/4 v2, 0x2

    .line 40
    invoke-static {p1, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    const/4 v5, 0x6

    .line 48
    const/4 v6, 0x0

    .line 49
    const/4 v3, 0x0

    .line 50
    const/4 v4, 0x0

    .line 51
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/VoicePcm;->pcm16ToFloat$default(Lcom/dsh/mobile/VoicePcm;[BIIILjava/lang/Object;)[F

    .line 52
    .line 53
    .line 54
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 55
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->pendingPackets:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 56
    .line 57
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicInteger;->incrementAndGet()I

    .line 58
    .line 59
    .line 60
    iget-object v1, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 61
    .line 62
    new-instance v2, Li72;

    .line 63
    .line 64
    const/16 v3, 0xb

    .line 65
    .line 66
    invoke-direct {v2, p0, v0, p1, v3}, Li72;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 67
    .line 68
    .line 69
    invoke-interface {v1, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 70
    .line 71
    .line 72
    const/4 p0, 0x0

    .line 73
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 74
    .line 75
    .line 76
    return-void

    .line 77
    :catch_0
    move-exception v0

    .line 78
    move-object p0, v0

    .line 79
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object p0

    .line 83
    if-nez p0, :cond_2

    .line 84
    .line 85
    const-string p0, "PCM \u89e3\u4e0d\u5f00"

    .line 86
    .line 87
    :cond_2
    const-string p1, "voice_ondevice_audio_invalid"

    .line 88
    .line 89
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 90
    .line 91
    .line 92
    return-void
.end method

.method public final feedVad(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 7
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
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->vadSession:Lcom/dsh/mobile/VadSession;

    .line 8
    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    const-string p0, "voice_ondevice_session_missing"

    .line 12
    .line 13
    const-string p1, "\u6ca1\u6709\u8fdb\u884c\u4e2d\u7684 VAD \u4f1a\u8bdd"

    .line 14
    .line 15
    invoke-interface {p2, p0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    :try_start_0
    sget-object v1, Lcom/dsh/mobile/VoicePcm;->INSTANCE:Lcom/dsh/mobile/VoicePcm;

    .line 20
    .line 21
    const/4 v2, 0x2

    .line 22
    invoke-static {p1, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    const/4 v5, 0x6

    .line 30
    const/4 v6, 0x0

    .line 31
    const/4 v3, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    invoke-static/range {v1 .. v6}, Lcom/dsh/mobile/VoicePcm;->pcm16ToFloat$default(Lcom/dsh/mobile/VoicePcm;[BIIILjava/lang/Object;)[F

    .line 34
    .line 35
    .line 36
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 37
    new-instance v1, Ls61;

    .line 38
    .line 39
    const/4 v2, 0x7

    .line 40
    invoke-direct {v1, p0, v0, p1, v2}, Ls61;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    invoke-direct {p0, p2, v1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :catch_0
    move-exception v0

    .line 48
    move-object p0, v0

    .line 49
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    if-nez p0, :cond_1

    .line 54
    .line 55
    const-string p0, "PCM \u89e3\u4e0d\u5f00"

    .line 56
    .line 57
    :cond_1
    const-string p1, "voice_ondevice_audio_invalid"

    .line 58
    .line 59
    invoke-interface {p2, p1, p0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHVoiceOnDevice"

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStatus(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lu83;

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    invoke-direct {v0, p0, v1}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final identifySpeaker(Ljava/lang/String;DLcom/facebook/react/bridge/Promise;)V
    .locals 1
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
    new-instance v0, Lt83;

    .line 8
    .line 9
    invoke-direct {v0, p0, p1, p2, p3}, Lt83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;D)V

    .line 10
    .line 11
    .line 12
    invoke-direct {p0, p4, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public invalidate()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/VoiceOnDeviceModule;->engine:Lcom/dsh/mobile/VoiceOnDeviceEngine;

    .line 7
    .line 8
    const-string v1, "all"

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/VoiceOnDeviceEngine;->unloadModel(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final loadModel(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    new-instance v0, Ls83;

    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-direct {v0, p1, p0, v1}, Ls83;-><init>(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final punctuate(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    new-instance v0, Ls83;

    .line 8
    .line 9
    const/4 v1, 0x1

    .line 10
    invoke-direct {v0, p0, p1, v1}, Ls83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final startStream(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    new-instance v0, Ls83;

    .line 8
    .line 9
    const/4 v1, 0x3

    .line 10
    invoke-direct {v0, p1, p0, v1}, Ls83;-><init>(Ljava/lang/String;Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final startVad(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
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
    new-instance p1, Lu83;

    .line 8
    .line 9
    const/4 v0, 0x3

    .line 10
    invoke-direct {p1, p0, v0}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final stopStream(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lu83;

    .line 5
    .line 6
    const/4 v1, 0x4

    .line 7
    invoke-direct {v0, p0, v1}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final stopVad(Lcom/facebook/react/bridge/Promise;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lu83;

    .line 5
    .line 6
    const/4 v1, 0x5

    .line 7
    invoke-direct {v0, p0, v1}, Lu83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;B)V

    .line 8
    .line 9
    .line 10
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final transcribeFile(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    new-instance v0, Ls83;

    .line 8
    .line 9
    const/4 v1, 0x4

    .line 10
    invoke-direct {v0, p0, p1, v1}, Ls83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final unloadModel(Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 2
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
    new-instance v0, Ls83;

    .line 8
    .line 9
    const/4 v1, 0x2

    .line 10
    invoke-direct {v0, p0, p1, v1}, Ls83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;B)V

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p2, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method public final verifySpeaker(Ljava/lang/String;Ljava/lang/String;DLcom/facebook/react/bridge/Promise;)V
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance v0, Lv83;

    .line 11
    .line 12
    move-object v1, p0

    .line 13
    move-object v2, p1

    .line 14
    move-object v3, p2

    .line 15
    move-wide v4, p3

    .line 16
    invoke-direct/range {v0 .. v5}, Lv83;-><init>(Lcom/dsh/mobile/VoiceOnDeviceModule;Ljava/lang/String;Ljava/lang/String;D)V

    .line 17
    .line 18
    .line 19
    invoke-direct {v1, p5, v0}, Lcom/dsh/mobile/VoiceOnDeviceModule;->runOnWorker(Lcom/facebook/react/bridge/Promise;Lsy0;)V

    .line 20
    .line 21
    .line 22
    return-void
.end method
