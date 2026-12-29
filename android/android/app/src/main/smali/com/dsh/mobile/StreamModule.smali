.class public final Lcom/dsh/mobile/StreamModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/bridge/LifecycleEventListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/StreamModule$BufferOverflow;,
        Lcom/dsh/mobile/StreamModule$Companion;,
        Lcom/dsh/mobile/StreamModule$Decoder;,
        Lcom/dsh/mobile/StreamModule$Offer;,
        Lcom/dsh/mobile/StreamModule$StreamBuffer;,
        Lcom/dsh/mobile/StreamModule$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/StreamModule$Companion;

.field public static final EVENT_BATCH:Ljava/lang/String; = "dsh.stream.batch"

.field public static final EVENT_CLOSE:Ljava/lang/String; = "dsh.stream.close"

.field public static final EVENT_ERROR:Ljava/lang/String; = "dsh.stream.error"

.field public static final EVENT_MESSAGE:Ljava/lang/String; = "dsh.stream.message"

.field public static final EVENT_OPEN:Ljava/lang/String; = "dsh.stream.open"

.field public static final MAX_BUFFERED_BYTES:I = 0x200000

.field public static final MAX_BUFFERED_FRAMES:I = 0x200

.field public static final MAX_ERROR_BODY_BYTES:I = 0x10000

.field public static final PLAINTEXT_MAX_BUFFERED_BYTES:I = 0x800000

.field public static final PLAINTEXT_MAX_BUFFERED_FRAMES:I = 0x1000


# instance fields
.field private awaitingAck:Z

.field private final buffers:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/StreamModule$StreamBuffer;",
            ">;"
        }
    .end annotation
.end field

.field private final calls:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lvm;",
            ">;"
        }
    .end annotation
.end field

.field private final client:Loy1;

.field private final decoders:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/StreamModule$Decoder;",
            ">;"
        }
    .end annotation
.end field

.field private delivery:I

.field private foreground:Z

.field private final live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap$KeySetView<",
            "Ljava/lang/String;",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end field

.field private final main:Landroid/os/Handler;

.field private final outbox:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private outboxBytes:I

.field private final outboxLock:Ljava/lang/Object;

.field private scheduled:Z

.field private final watch:Ljava/util/concurrent/ScheduledExecutorService;

.field private final watchdogs:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;>;"
        }
    .end annotation
.end field

.field private final worker:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/StreamModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/StreamModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/StreamModule;->Companion:Lcom/dsh/mobile/StreamModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 13
    .line 14
    invoke-static {}, Ljava/util/concurrent/ConcurrentHashMap;->newKeySet()Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 19
    .line 20
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 21
    .line 22
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 26
    .line 27
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 28
    .line 29
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 30
    .line 31
    .line 32
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 33
    .line 34
    invoke-static {}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor()Ljava/util/concurrent/ScheduledExecutorService;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->watch:Ljava/util/concurrent/ScheduledExecutorService;

    .line 39
    .line 40
    new-instance v0, Ljava/util/concurrent/ConcurrentHashMap;

    .line 41
    .line 42
    invoke-direct {v0}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 43
    .line 44
    .line 45
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 46
    .line 47
    new-instance v0, Ljava/lang/Object;

    .line 48
    .line 49
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 50
    .line 51
    .line 52
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 53
    .line 54
    new-instance v0, Lpa;

    .line 55
    .line 56
    invoke-direct {v0}, Lpa;-><init>()V

    .line 57
    .line 58
    .line 59
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 60
    .line 61
    const/4 v0, 0x1

    .line 62
    iput-boolean v0, p0, Lcom/dsh/mobile/StreamModule;->foreground:Z

    .line 63
    .line 64
    invoke-static {}, Ljava/util/concurrent/Executors;->newCachedThreadPool()Ljava/util/concurrent/ExecutorService;

    .line 65
    .line 66
    .line 67
    move-result-object v0

    .line 68
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 69
    .line 70
    new-instance v0, Landroid/os/Handler;

    .line 71
    .line 72
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 73
    .line 74
    .line 75
    move-result-object v1

    .line 76
    invoke-direct {v0, v1}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 77
    .line 78
    .line 79
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->main:Landroid/os/Handler;

    .line 80
    .line 81
    invoke-virtual {p1, p0}, Lcom/facebook/react/bridge/ReactContext;->addLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 82
    .line 83
    .line 84
    new-instance p1, Lny1;

    .line 85
    .line 86
    invoke-direct {p1}, Lny1;-><init>()V

    .line 87
    .line 88
    .line 89
    const-wide/16 v0, 0x14

    .line 90
    .line 91
    sget-object v2, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 92
    .line 93
    invoke-virtual {p1, v0, v1, v2}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 94
    .line 95
    .line 96
    const-wide/16 v3, 0x0

    .line 97
    .line 98
    sget-object v5, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 99
    .line 100
    invoke-virtual {p1, v3, v4, v5}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 101
    .line 102
    .line 103
    invoke-virtual {p1, v0, v1, v2}, Lny1;->f(JLjava/util/concurrent/TimeUnit;)V

    .line 104
    .line 105
    .line 106
    const/4 v0, 0x0

    .line 107
    iput-boolean v0, p1, Lny1;->f:Z

    .line 108
    .line 109
    new-instance v0, Loy1;

    .line 110
    .line 111
    invoke-direct {v0, p1}, Loy1;-><init>(Lny1;)V

    .line 112
    .line 113
    .line 114
    iput-object v0, p0, Lcom/dsh/mobile/StreamModule;->client:Loy1;

    .line 115
    .line 116
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/StreamModule$Decoder;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/StreamModule;->armDecoder$lambda$2(Lcom/dsh/mobile/StreamModule$Decoder;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final armDecoder(Ljava/lang/String;Lorg/json/JSONObject;)Z
    .locals 11

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    const-string v1, "keyDown"

    .line 3
    .line 4
    invoke-virtual {p2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object v1

    .line 8
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 12
    .line 13
    .line 14
    move-result v2

    .line 15
    const/4 v3, 0x0

    .line 16
    if-gtz v2, :cond_0

    .line 17
    .line 18
    move-object v1, v3

    .line 19
    :cond_0
    if-eqz v1, :cond_1

    .line 20
    .line 21
    const/16 v2, 0xb

    .line 22
    .line 23
    invoke-static {v1, v2}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 24
    .line 25
    .line 26
    move-result-object v3

    .line 27
    array-length v1, v3

    .line 28
    const/16 v2, 0x20

    .line 29
    .line 30
    if-eq v1, v2, :cond_1

    .line 31
    .line 32
    const-string p2, "Failed requirement."

    .line 33
    .line 34
    new-instance v1, Ljava/lang/IllegalArgumentException;

    .line 35
    .line 36
    invoke-direct {v1, p2}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    throw v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 40
    :cond_1
    new-instance v2, Lcom/dsh/mobile/StreamModule$Decoder;

    .line 41
    .line 42
    const-string v1, "aadPrefix"

    .line 43
    .line 44
    invoke-virtual {p2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 45
    .line 46
    .line 47
    move-result-object v4

    .line 48
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 49
    .line 50
    .line 51
    const-string v1, "connectMs"

    .line 52
    .line 53
    const-wide/16 v5, 0x2710

    .line 54
    .line 55
    invoke-virtual {p2, v1, v5, v6}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 56
    .line 57
    .line 58
    move-result-wide v5

    .line 59
    const-string v1, "silentMs"

    .line 60
    .line 61
    const-wide/32 v7, 0x88b8

    .line 62
    .line 63
    .line 64
    invoke-virtual {p2, v1, v7, v8}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 65
    .line 66
    .line 67
    move-result-wide v7

    .line 68
    const-string v1, "replacing"

    .line 69
    .line 70
    invoke-virtual {p2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v9

    .line 74
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    .line 76
    .line 77
    const-string v1, "settledScope"

    .line 78
    .line 79
    invoke-virtual {p2, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 80
    .line 81
    .line 82
    move-result-object v10

    .line 83
    invoke-virtual {v10}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    invoke-direct/range {v2 .. v10}, Lcom/dsh/mobile/StreamModule$Decoder;-><init>([BLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)V

    .line 87
    .line 88
    .line 89
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 90
    .line 91
    invoke-interface {p2, p1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 92
    .line 93
    .line 94
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 95
    .line 96
    iget-object v3, p0, Lcom/dsh/mobile/StreamModule;->watch:Ljava/util/concurrent/ScheduledExecutorService;

    .line 97
    .line 98
    new-instance v4, Lcom/dsh/mobile/l;

    .line 99
    .line 100
    invoke-direct {v4, v2, p0, p1, v0}, Lcom/dsh/mobile/l;-><init>(Ljava/lang/Object;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;B)V

    .line 101
    .line 102
    .line 103
    const-wide/16 v7, 0x1

    .line 104
    .line 105
    sget-object v9, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 106
    .line 107
    const-wide/16 v5, 0x1

    .line 108
    .line 109
    invoke-interface/range {v3 .. v9}, Ljava/util/concurrent/ScheduledExecutorService;->scheduleAtFixedRate(Ljava/lang/Runnable;JJLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 110
    .line 111
    .line 112
    move-result-object p0

    .line 113
    invoke-interface {p2, p1, p0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 114
    .line 115
    .line 116
    const/4 p0, 0x1

    .line 117
    return p0

    .line 118
    :catch_0
    const/16 v7, 0x18

    .line 119
    .line 120
    const/4 v8, 0x0

    .line 121
    const/4 v3, 0x0

    .line 122
    const-string v4, "invalid stream key"

    .line 123
    .line 124
    const/4 v5, 0x0

    .line 125
    const/4 v6, 0x0

    .line 126
    move-object v1, p0

    .line 127
    move-object v2, p1

    .line 128
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 129
    .line 130
    .line 131
    return v0
.end method

.method private static final armDecoder$lambda$2(Lcom/dsh/mobile/StreamModule$Decoder;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 2
    .line 3
    .line 4
    move-result-wide v0

    .line 5
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getLastFrameAt()J

    .line 6
    .line 7
    .line 8
    move-result-wide v2

    .line 9
    sub-long/2addr v0, v2

    .line 10
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getOpened()Z

    .line 11
    .line 12
    .line 13
    move-result v2

    .line 14
    if-nez v2, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getConnectMs()J

    .line 17
    .line 18
    .line 19
    move-result-wide v2

    .line 20
    cmp-long v2, v0, v2

    .line 21
    .line 22
    if-gez v2, :cond_1

    .line 23
    .line 24
    :cond_0
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getOpened()Z

    .line 25
    .line 26
    .line 27
    move-result v2

    .line 28
    if-eqz v2, :cond_4

    .line 29
    .line 30
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getHeartbeatSeen()Z

    .line 31
    .line 32
    .line 33
    move-result v2

    .line 34
    if-eqz v2, :cond_4

    .line 35
    .line 36
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$Decoder;->getSilentMs()J

    .line 37
    .line 38
    .line 39
    move-result-wide v2

    .line 40
    cmp-long p0, v0, v2

    .line 41
    .line 42
    if-lez p0, :cond_4

    .line 43
    .line 44
    :cond_1
    iget-object p0, p1, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 45
    .line 46
    invoke-virtual {p0, p2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    if-eqz p0, :cond_4

    .line 51
    .line 52
    iget-object p0, p1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 53
    .line 54
    invoke-virtual {p0, p2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    check-cast p0, Ljava/util/concurrent/ScheduledFuture;

    .line 59
    .line 60
    if-eqz p0, :cond_2

    .line 61
    .line 62
    const/4 v0, 0x0

    .line 63
    invoke-interface {p0, v0}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 64
    .line 65
    .line 66
    :cond_2
    iget-object p0, p1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 67
    .line 68
    invoke-virtual {p0, p2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p0

    .line 72
    check-cast p0, Lvm;

    .line 73
    .line 74
    if-eqz p0, :cond_3

    .line 75
    .line 76
    check-cast p0, Ljb2;

    .line 77
    .line 78
    invoke-virtual {p0}, Ljb2;->c()V

    .line 79
    .line 80
    .line 81
    :cond_3
    const/16 v6, 0x18

    .line 82
    .line 83
    const/4 v7, 0x0

    .line 84
    const/4 v2, 0x0

    .line 85
    const-string v3, "stream liveness timeout"

    .line 86
    .line 87
    const/4 v4, 0x0

    .line 88
    const/4 v5, 0x0

    .line 89
    move-object v0, p1

    .line 90
    move-object v1, p2

    .line 91
    invoke-static/range {v0 .. v7}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 92
    .line 93
    .line 94
    :cond_4
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 0

    .line 1
    invoke-static/range {p0 .. p5}, Lcom/dsh/mobile/StreamModule;->startRequest$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final buildRequest(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)Lgd2;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)",
            "Lgd2;"
        }
    .end annotation

    .line 1
    new-instance p0, Led2;

    .line 2
    .line 3
    invoke-direct {p0}, Led2;-><init>()V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Led2;->g(Ljava/lang/String;)V

    .line 7
    .line 8
    .line 9
    invoke-interface {p4}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 10
    .line 11
    .line 12
    move-result-object p1

    .line 13
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    const/4 p4, 0x0

    .line 18
    move-object v0, p4

    .line 19
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-eqz v1, :cond_5

    .line 24
    .line 25
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    check-cast v1, Ljava/util/Map$Entry;

    .line 30
    .line 31
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object v2

    .line 35
    check-cast v2, Ljava/lang/String;

    .line 36
    .line 37
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    move-result-object v1

    .line 41
    check-cast v1, Ljava/lang/String;

    .line 42
    .line 43
    sget-object v3, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 44
    .line 45
    invoke-virtual {v2, v3}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    invoke-virtual {v3}, Ljava/lang/String;->hashCode()I

    .line 53
    .line 54
    .line 55
    move-result v4

    .line 56
    const v5, -0x4384d946

    .line 57
    .line 58
    .line 59
    if-eq v4, v5, :cond_2

    .line 60
    .line 61
    const v5, -0x2e3b8122

    .line 62
    .line 63
    .line 64
    if-eq v4, v5, :cond_1

    .line 65
    .line 66
    const v5, 0x30f5a8

    .line 67
    .line 68
    .line 69
    if-ne v4, v5, :cond_3

    .line 70
    .line 71
    const-string v4, "host"

    .line 72
    .line 73
    invoke-virtual {v3, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    move-result v4

    .line 77
    if-nez v4, :cond_0

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_1
    const-string v4, "connection"

    .line 81
    .line 82
    invoke-virtual {v3, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 83
    .line 84
    .line 85
    move-result v4

    .line 86
    if-nez v4, :cond_0

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_2
    const-string v4, "content-length"

    .line 90
    .line 91
    invoke-virtual {v3, v4}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v4

    .line 95
    if-nez v4, :cond_0

    .line 96
    .line 97
    :cond_3
    :goto_1
    const-string v4, "content-type"

    .line 98
    .line 99
    invoke-virtual {v3, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 100
    .line 101
    .line 102
    move-result v3

    .line 103
    if-eqz v3, :cond_4

    .line 104
    .line 105
    move-object v0, v1

    .line 106
    :cond_4
    invoke-virtual {p0, v2, v1}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    goto :goto_0

    .line 110
    :cond_5
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 111
    .line 112
    .line 113
    move-result p1

    .line 114
    const-string v1, "GET"

    .line 115
    .line 116
    if-nez p1, :cond_6

    .line 117
    .line 118
    move-object p1, v1

    .line 119
    goto :goto_2

    .line 120
    :cond_6
    sget-object p1, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 121
    .line 122
    invoke-virtual {p2, p1}, Ljava/lang/String;->toUpperCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object p1

    .line 126
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 127
    .line 128
    .line 129
    :goto_2
    if-eqz p3, :cond_8

    .line 130
    .line 131
    sget-object p2, Lld2;->Companion:Lkd2;

    .line 132
    .line 133
    if-eqz v0, :cond_7

    .line 134
    .line 135
    sget-object v1, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 136
    .line 137
    :try_start_0
    invoke-static {v0}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 138
    .line 139
    .line 140
    move-result-object p4
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 141
    :catch_0
    :cond_7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 142
    .line 143
    .line 144
    invoke-static {p3, p4}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    .line 145
    .line 146
    .line 147
    move-result-object p4

    .line 148
    goto :goto_3

    .line 149
    :cond_8
    invoke-virtual {p1, v1}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 150
    .line 151
    .line 152
    move-result p2

    .line 153
    if-nez p2, :cond_a

    .line 154
    .line 155
    const-string p2, "HEAD"

    .line 156
    .line 157
    invoke-virtual {p1, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 158
    .line 159
    .line 160
    move-result p2

    .line 161
    if-nez p2, :cond_a

    .line 162
    .line 163
    sget-object p2, Lld2;->Companion:Lkd2;

    .line 164
    .line 165
    if-eqz v0, :cond_9

    .line 166
    .line 167
    sget-object p3, Lhq1;->d:Ljava/util/regex/Pattern;

    .line 168
    .line 169
    :try_start_1
    invoke-static {v0}, Lpj3;->c(Ljava/lang/String;)Lhq1;

    .line 170
    .line 171
    .line 172
    move-result-object p4
    :try_end_1
    .catch Ljava/lang/IllegalArgumentException; {:try_start_1 .. :try_end_1} :catch_1

    .line 173
    :catch_1
    :cond_9
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 174
    .line 175
    .line 176
    const-string p2, ""

    .line 177
    .line 178
    invoke-static {p2, p4}, Lkd2;->a(Ljava/lang/String;Lhq1;)Ljd2;

    .line 179
    .line 180
    .line 181
    move-result-object p4

    .line 182
    :cond_a
    :goto_3
    invoke-virtual {p0, p1, p4}, Led2;->e(Ljava/lang/String;Lld2;)V

    .line 183
    .line 184
    .line 185
    invoke-virtual {p0}, Led2;->b()Lgd2;

    .line 186
    .line 187
    .line 188
    move-result-object p0

    .line 189
    return-object p0
.end method

.method public static synthetic c(Ljava/lang/String;Li12;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/StreamModule;->stopTransport$lambda$0$0(Ljava/lang/String;Li12;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(Lcom/dsh/mobile/StreamModule$StreamBuffer;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/StreamModule;->setActive$lambda$3(Lcom/dsh/mobile/StreamModule$StreamBuffer;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/StreamModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/StreamModule;->scheduleDelivery$lambda$1(Lcom/dsh/mobile/StreamModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 7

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
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 16
    .line 17
    monitor-enter v1

    .line 18
    :try_start_0
    const-string v2, "streamId"

    .line 19
    .line 20
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v2

    .line 24
    if-eqz v2, :cond_4

    .line 25
    .line 26
    const-string v3, "_bytes"

    .line 27
    .line 28
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eqz v3, :cond_1

    .line 33
    .line 34
    const-string v3, "_bytes"

    .line 35
    .line 36
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 37
    .line 38
    .line 39
    move-result v3

    .line 40
    goto :goto_0

    .line 41
    :cond_1
    const/4 v3, 0x0

    .line 42
    :goto_0
    iget-object v4, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 43
    .line 44
    invoke-virtual {v4}, Lpa;->b()I

    .line 45
    .line 46
    .line 47
    move-result v4

    .line 48
    const/16 v5, 0x200

    .line 49
    .line 50
    if-ge v4, v5, :cond_2

    .line 51
    .line 52
    iget-object v4, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 53
    .line 54
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 55
    .line 56
    .line 57
    move-result v4

    .line 58
    if-nez v4, :cond_3

    .line 59
    .line 60
    iget v4, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 61
    .line 62
    add-int/2addr v4, v3

    .line 63
    const/high16 v5, 0x200000

    .line 64
    .line 65
    if-le v4, v5, :cond_3

    .line 66
    .line 67
    :cond_2
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 68
    .line 69
    .line 70
    move-result v4

    .line 71
    if-eqz v4, :cond_3

    .line 72
    .line 73
    iget-object v4, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 74
    .line 75
    invoke-virtual {v4, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 76
    .line 77
    .line 78
    move-result v4

    .line 79
    if-eqz v4, :cond_3

    .line 80
    .line 81
    iget-object v4, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 82
    .line 83
    const-wide/16 v5, 0x3e8

    .line 84
    .line 85
    invoke-virtual {v4, v5, v6}, Ljava/lang/Object;->wait(J)V

    .line 86
    .line 87
    .line 88
    goto :goto_0

    .line 89
    :cond_3
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 90
    .line 91
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 95
    if-nez v0, :cond_5

    .line 96
    .line 97
    :cond_4
    monitor-exit v1

    .line 98
    return-void

    .line 99
    :cond_5
    :try_start_1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 100
    .line 101
    new-instance v2, Li12;

    .line 102
    .line 103
    invoke-direct {v2, p1, p2}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 104
    .line 105
    .line 106
    invoke-virtual {v0, v2}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 107
    .line 108
    .line 109
    iget p1, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 110
    .line 111
    add-int/2addr p1, v3

    .line 112
    iput p1, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 113
    .line 114
    monitor-exit v1

    .line 115
    invoke-direct {p0}, Lcom/dsh/mobile/StreamModule;->scheduleDelivery()V

    .line 116
    .line 117
    .line 118
    return-void

    .line 119
    :catchall_0
    move-exception p0

    .line 120
    monitor-exit v1

    .line 121
    throw p0
.end method

.method private final emitClose(Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "streamId"

    .line 6
    .line 7
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    const-string p1, "dsh.stream.close"

    .line 11
    .line 12
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private final emitError(Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "streamId"

    .line 6
    .line 7
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    const-string p1, "status"

    .line 11
    .line 12
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 13
    .line 14
    .line 15
    const-string p1, "message"

    .line 16
    .line 17
    invoke-interface {v0, p1, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    if-eqz p5, :cond_0

    .line 21
    .line 22
    const-string p1, "body"

    .line 23
    .line 24
    invoke-interface {v0, p1, p5}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 25
    .line 26
    .line 27
    :cond_0
    if-eqz p4, :cond_1

    .line 28
    .line 29
    const-string p1, "dataCorrupt"

    .line 30
    .line 31
    const/4 p2, 0x1

    .line 32
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 33
    .line 34
    .line 35
    :cond_1
    const-string p1, "dsh.stream.error"

    .line 36
    .line 37
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 38
    .line 39
    .line 40
    return-void
.end method

.method public static synthetic emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V
    .locals 6

    .line 1
    and-int/lit8 p7, p6, 0x8

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    const/4 p4, 0x0

    .line 6
    :cond_0
    move v4, p4

    .line 7
    and-int/lit8 p6, p6, 0x10

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    const/4 p5, 0x0

    .line 12
    :cond_1
    move-object v0, p0

    .line 13
    move-object v1, p1

    .line 14
    move v2, p2

    .line 15
    move-object v3, p3

    .line 16
    move-object v5, p5

    .line 17
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/StreamModule;->emitError(Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method private final emitMessage(Ljava/lang/String;Ljava/lang/String;)V
    .locals 17

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    move-object/from16 v0, p2

    .line 6
    .line 7
    const-string v3, "type"

    .line 8
    .line 9
    iget-object v4, v1, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 10
    .line 11
    invoke-virtual {v4, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result v4

    .line 15
    if-eqz v4, :cond_11

    .line 16
    .line 17
    iget-object v4, v1, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {v4, v2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v4

    .line 23
    check-cast v4, Lcom/dsh/mobile/StreamModule$Decoder;

    .line 24
    .line 25
    const-string v5, "streamId"

    .line 26
    .line 27
    const-string v6, "dsh.stream.message"

    .line 28
    .line 29
    if-nez v4, :cond_0

    .line 30
    .line 31
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 32
    .line 33
    .line 34
    move-result-object v3

    .line 35
    invoke-interface {v3, v5, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const-string v2, "data"

    .line 39
    .line 40
    invoke-interface {v3, v2, v0}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    invoke-direct {v1, v6, v3}, Lcom/dsh/mobile/StreamModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 44
    .line 45
    .line 46
    return-void

    .line 47
    :cond_0
    :try_start_0
    new-instance v9, Lorg/json/JSONObject;

    .line 48
    .line 49
    invoke-direct {v9, v0}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getKey()[B

    .line 53
    .line 54
    .line 55
    move-result-object v10

    .line 56
    if-eqz v10, :cond_3

    .line 57
    .line 58
    const-string v10, "v"

    .line 59
    .line 60
    invoke-virtual {v9, v10}, Lorg/json/JSONObject;->optInt(Ljava/lang/String;)I

    .line 61
    .line 62
    .line 63
    move-result v10
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 64
    const-string v11, "Failed requirement."

    .line 65
    .line 66
    const/4 v12, 0x2

    .line 67
    if-ne v10, v12, :cond_e

    .line 68
    .line 69
    :try_start_1
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getSeq()J

    .line 70
    .line 71
    .line 72
    move-result-wide v13

    .line 73
    const-wide/16 v15, 0x1

    .line 74
    .line 75
    add-long/2addr v13, v15

    .line 76
    invoke-virtual {v4, v13, v14}, Lcom/dsh/mobile/StreamModule$Decoder;->setSeq(J)V

    .line 77
    .line 78
    .line 79
    const-string v10, "n"

    .line 80
    .line 81
    invoke-virtual {v9, v10}, Lorg/json/JSONObject;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v10

    .line 85
    const/16 v13, 0xb

    .line 86
    .line 87
    invoke-static {v10, v13}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 88
    .line 89
    .line 90
    move-result-object v10

    .line 91
    const-string v13, "c"

    .line 92
    .line 93
    invoke-virtual {v9, v13}, Lorg/json/JSONObject;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v13

    .line 97
    invoke-static {v13, v12}, Landroid/util/Base64;->decode(Ljava/lang/String;I)[B

    .line 98
    .line 99
    .line 100
    move-result-object v13

    .line 101
    const-string v14, "AES/GCM/NoPadding"

    .line 102
    .line 103
    invoke-static {v14}, Ljavax/crypto/Cipher;->getInstance(Ljava/lang/String;)Ljavax/crypto/Cipher;

    .line 104
    .line 105
    .line 106
    move-result-object v14

    .line 107
    new-instance v15, Ljavax/crypto/spec/SecretKeySpec;

    .line 108
    .line 109
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getKey()[B

    .line 110
    .line 111
    .line 112
    move-result-object v8

    .line 113
    const-string v7, "AES"

    .line 114
    .line 115
    invoke-direct {v15, v8, v7}, Ljavax/crypto/spec/SecretKeySpec;-><init>([BLjava/lang/String;)V

    .line 116
    .line 117
    .line 118
    new-instance v7, Ljavax/crypto/spec/GCMParameterSpec;

    .line 119
    .line 120
    const/16 v8, 0x80

    .line 121
    .line 122
    invoke-direct {v7, v8, v10}, Ljavax/crypto/spec/GCMParameterSpec;-><init>(I[B)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v14, v12, v15, v7}, Ljavax/crypto/Cipher;->init(ILjava/security/Key;Ljava/security/spec/AlgorithmParameterSpec;)V

    .line 126
    .line 127
    .line 128
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getAadPrefix()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v7

    .line 132
    move-object v8, v11

    .line 133
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getSeq()J

    .line 134
    .line 135
    .line 136
    move-result-wide v10

    .line 137
    new-instance v12, Ljava/lang/StringBuilder;

    .line 138
    .line 139
    invoke-direct {v12}, Ljava/lang/StringBuilder;-><init>()V

    .line 140
    .line 141
    .line 142
    invoke-virtual {v12, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    const-string v7, "|"

    .line 146
    .line 147
    invoke-virtual {v12, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v12, v10, v11}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    invoke-virtual {v12}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object v7

    .line 157
    sget-object v10, Lr00;->a:Ljava/nio/charset/Charset;

    .line 158
    .line 159
    invoke-virtual {v7, v10}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 160
    .line 161
    .line 162
    move-result-object v7

    .line 163
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 164
    .line 165
    .line 166
    invoke-virtual {v14, v7}, Ljavax/crypto/Cipher;->updateAAD([B)V

    .line 167
    .line 168
    .line 169
    invoke-virtual {v14, v13}, Ljavax/crypto/Cipher;->doFinal([B)[B

    .line 170
    .line 171
    .line 172
    move-result-object v7

    .line 173
    const-string v11, "z"

    .line 174
    .line 175
    invoke-virtual {v9, v11}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 176
    .line 177
    .line 178
    move-result-object v9

    .line 179
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 180
    .line 181
    .line 182
    invoke-interface {v9}, Ljava/lang/CharSequence;->length()I

    .line 183
    .line 184
    .line 185
    move-result v11
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 186
    const-string v12, "g"

    .line 187
    .line 188
    if-eqz v11, :cond_1

    .line 189
    .line 190
    :try_start_2
    invoke-virtual {v9, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 191
    .line 192
    .line 193
    move-result v11

    .line 194
    if-eqz v11, :cond_d

    .line 195
    .line 196
    :cond_1
    invoke-virtual {v9, v12}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 197
    .line 198
    .line 199
    move-result v8

    .line 200
    if-eqz v8, :cond_2

    .line 201
    .line 202
    new-instance v8, Ljava/util/zip/GZIPInputStream;

    .line 203
    .line 204
    new-instance v9, Ljava/io/ByteArrayInputStream;

    .line 205
    .line 206
    invoke-direct {v9, v7}, Ljava/io/ByteArrayInputStream;-><init>([B)V

    .line 207
    .line 208
    .line 209
    invoke-direct {v8, v9}, Ljava/util/zip/GZIPInputStream;-><init>(Ljava/io/InputStream;)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 210
    .line 211
    .line 212
    :try_start_3
    invoke-static {v8}, Lcw3;->c(Ljava/io/InputStream;)[B

    .line 213
    .line 214
    .line 215
    move-result-object v7
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 216
    :try_start_4
    invoke-interface {v8}, Ljava/io/Closeable;->close()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 217
    .line 218
    .line 219
    goto :goto_0

    .line 220
    :catchall_0
    move-exception v0

    .line 221
    move-object v3, v0

    .line 222
    :try_start_5
    throw v3
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 223
    :catchall_1
    move-exception v0

    .line 224
    :try_start_6
    invoke-static {v8, v3}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 225
    .line 226
    .line 227
    throw v0

    .line 228
    :cond_2
    :goto_0
    new-instance v9, Lorg/json/JSONObject;

    .line 229
    .line 230
    new-instance v8, Ljava/lang/String;

    .line 231
    .line 232
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 233
    .line 234
    .line 235
    invoke-direct {v8, v7, v10}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 236
    .line 237
    .line 238
    invoke-direct {v9, v8}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V

    .line 239
    .line 240
    .line 241
    :cond_3
    const/4 v7, 0x0

    .line 242
    invoke-virtual {v4, v7}, Lcom/dsh/mobile/StreamModule$Decoder;->setMalformed(I)V

    .line 243
    .line 244
    .line 245
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 246
    .line 247
    .line 248
    move-result-wide v7

    .line 249
    invoke-virtual {v4, v7, v8}, Lcom/dsh/mobile/StreamModule$Decoder;->setLastFrameAt(J)V

    .line 250
    .line 251
    .line 252
    invoke-virtual {v9, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 253
    .line 254
    .line 255
    move-result-object v7

    .line 256
    const-string v8, "batch"

    .line 257
    .line 258
    invoke-static {v7, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 259
    .line 260
    .line 261
    move-result v7

    .line 262
    if-eqz v7, :cond_4

    .line 263
    .line 264
    const-string v7, "events"

    .line 265
    .line 266
    invoke-virtual {v9, v7}, Lorg/json/JSONObject;->optJSONArray(Ljava/lang/String;)Lorg/json/JSONArray;

    .line 267
    .line 268
    .line 269
    move-result-object v7
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0

    .line 270
    goto :goto_1

    .line 271
    :cond_4
    const/4 v7, 0x0

    .line 272
    :goto_1
    const-string v8, "device/heartbeat"

    .line 273
    .line 274
    const-string v10, "session/heartbeat"

    .line 275
    .line 276
    const-string v11, "payload"

    .line 277
    .line 278
    if-eqz v7, :cond_9

    .line 279
    .line 280
    :try_start_7
    invoke-virtual {v7}, Lorg/json/JSONArray;->length()I

    .line 281
    .line 282
    .line 283
    move-result v12

    .line 284
    const/4 v13, 0x0

    .line 285
    :goto_2
    if-ge v13, v12, :cond_9

    .line 286
    .line 287
    invoke-virtual {v7, v13}, Lorg/json/JSONArray;->optJSONObject(I)Lorg/json/JSONObject;

    .line 288
    .line 289
    .line 290
    move-result-object v14

    .line 291
    if-eqz v14, :cond_8

    .line 292
    .line 293
    invoke-virtual {v14, v11}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 294
    .line 295
    .line 296
    move-result-object v15

    .line 297
    if-eqz v15, :cond_5

    .line 298
    .line 299
    move-object v14, v15

    .line 300
    :cond_5
    invoke-virtual {v14, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 301
    .line 302
    .line 303
    move-result-object v15

    .line 304
    invoke-static {v15, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 305
    .line 306
    .line 307
    move-result v15

    .line 308
    if-nez v15, :cond_6

    .line 309
    .line 310
    invoke-virtual {v14, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 311
    .line 312
    .line 313
    move-result-object v15

    .line 314
    invoke-static {v15, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 315
    .line 316
    .line 317
    move-result v15

    .line 318
    if-eqz v15, :cond_7

    .line 319
    .line 320
    :cond_6
    const/4 v15, 0x1

    .line 321
    invoke-virtual {v4, v15}, Lcom/dsh/mobile/StreamModule$Decoder;->setHeartbeatSeen(Z)V

    .line 322
    .line 323
    .line 324
    :cond_7
    invoke-direct {v1, v4, v14}, Lcom/dsh/mobile/StreamModule;->noteSettledFrame(Lcom/dsh/mobile/StreamModule$Decoder;Lorg/json/JSONObject;)V

    .line 325
    .line 326
    .line 327
    :cond_8
    add-int/lit8 v13, v13, 0x1

    .line 328
    .line 329
    goto :goto_2

    .line 330
    :cond_9
    invoke-virtual {v9, v11}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 331
    .line 332
    .line 333
    move-result-object v7

    .line 334
    if-nez v7, :cond_a

    .line 335
    .line 336
    move-object v7, v9

    .line 337
    :cond_a
    invoke-virtual {v7, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 338
    .line 339
    .line 340
    move-result-object v12

    .line 341
    invoke-static {v12, v10}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 342
    .line 343
    .line 344
    move-result v10

    .line 345
    if-nez v10, :cond_b

    .line 346
    .line 347
    invoke-virtual {v7, v3}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 348
    .line 349
    .line 350
    move-result-object v3

    .line 351
    invoke-static {v3, v8}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 352
    .line 353
    .line 354
    move-result v3

    .line 355
    if-eqz v3, :cond_c

    .line 356
    .line 357
    :cond_b
    const/4 v15, 0x1

    .line 358
    invoke-virtual {v4, v15}, Lcom/dsh/mobile/StreamModule$Decoder;->setHeartbeatSeen(Z)V

    .line 359
    .line 360
    .line 361
    :cond_c
    invoke-direct {v1, v4, v7}, Lcom/dsh/mobile/StreamModule;->noteSettledFrame(Lcom/dsh/mobile/StreamModule$Decoder;Lorg/json/JSONObject;)V

    .line 362
    .line 363
    .line 364
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 365
    .line 366
    .line 367
    move-result-object v3

    .line 368
    invoke-interface {v3, v5, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 369
    .line 370
    .line 371
    invoke-direct {v1, v9}, Lcom/dsh/mobile/StreamModule;->jsonMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    .line 372
    .line 373
    .line 374
    move-result-object v5

    .line 375
    invoke-interface {v3, v11, v5}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 376
    .line 377
    .line 378
    const-string v5, "_bytes"

    .line 379
    .line 380
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 381
    .line 382
    .line 383
    move-result v0

    .line 384
    const/16 v16, 0x1

    .line 385
    .line 386
    shl-int/lit8 v0, v0, 0x1

    .line 387
    .line 388
    invoke-interface {v3, v5, v0}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 389
    .line 390
    .line 391
    invoke-direct {v1, v6, v3}, Lcom/dsh/mobile/StreamModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 392
    .line 393
    .line 394
    return-void

    .line 395
    :cond_d
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 396
    .line 397
    invoke-direct {v0, v8}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 398
    .line 399
    .line 400
    throw v0

    .line 401
    :cond_e
    move-object v8, v11

    .line 402
    new-instance v0, Ljava/lang/IllegalArgumentException;

    .line 403
    .line 404
    invoke-direct {v0, v8}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;)V

    .line 405
    .line 406
    .line 407
    throw v0
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_0

    .line 408
    :catch_0
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getMalformed()I

    .line 409
    .line 410
    .line 411
    move-result v0

    .line 412
    const/16 v16, 0x1

    .line 413
    .line 414
    add-int/lit8 v0, v0, 0x1

    .line 415
    .line 416
    invoke-virtual {v4, v0}, Lcom/dsh/mobile/StreamModule$Decoder;->setMalformed(I)V

    .line 417
    .line 418
    .line 419
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getMalformed()I

    .line 420
    .line 421
    .line 422
    move-result v0

    .line 423
    const/16 v3, 0xa

    .line 424
    .line 425
    if-lt v0, v3, :cond_11

    .line 426
    .line 427
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 428
    .line 429
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 430
    .line 431
    .line 432
    move-result-object v0

    .line 433
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 434
    .line 435
    if-eqz v0, :cond_f

    .line 436
    .line 437
    const/4 v7, 0x0

    .line 438
    invoke-interface {v0, v7}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 439
    .line 440
    .line 441
    :cond_f
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 442
    .line 443
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 444
    .line 445
    .line 446
    move-result-object v0

    .line 447
    check-cast v0, Lvm;

    .line 448
    .line 449
    if-eqz v0, :cond_10

    .line 450
    .line 451
    check-cast v0, Ljb2;

    .line 452
    .line 453
    invoke-virtual {v0}, Ljb2;->c()V

    .line 454
    .line 455
    .line 456
    :cond_10
    const/16 v7, 0x10

    .line 457
    .line 458
    const/4 v8, 0x0

    .line 459
    const/4 v3, 0x0

    .line 460
    const-string v4, "stream envelope failed"

    .line 461
    .line 462
    const/4 v5, 0x1

    .line 463
    const/4 v6, 0x0

    .line 464
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 465
    .line 466
    .line 467
    :cond_11
    return-void
.end method

.method private final emitOpen(Ljava/lang/String;I)V
    .locals 2

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const-string v1, "streamId"

    .line 6
    .line 7
    invoke-interface {v0, v1, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    const-string v1, "status"

    .line 11
    .line 12
    invoke-interface {v0, v1, p2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 13
    .line 14
    .line 15
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 16
    .line 17
    invoke-virtual {p2, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    check-cast p1, Lcom/dsh/mobile/StreamModule$Decoder;

    .line 22
    .line 23
    const/4 p2, 0x0

    .line 24
    if-eqz p1, :cond_0

    .line 25
    .line 26
    invoke-virtual {p1}, Lcom/dsh/mobile/StreamModule$Decoder;->getHeartbeatSeen()Z

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    const/4 v1, 0x1

    .line 31
    if-ne p1, v1, :cond_0

    .line 32
    .line 33
    move p2, v1

    .line 34
    :cond_0
    const-string p1, "heartbeatExpected"

    .line 35
    .line 36
    invoke-interface {v0, p1, p2}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 37
    .line 38
    .line 39
    const-string p1, "dsh.stream.open"

    .line 40
    .line 41
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->emit(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 42
    .line 43
    .line 44
    return-void
.end method

.method private final errorBodyOf(Lte2;)Ljava/lang/String;
    .locals 2

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    invoke-virtual {p1}, Lte2;->source()Ltl;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_1

    .line 8
    .line 9
    const-wide/32 v0, 0x10000

    .line 10
    .line 11
    .line 12
    :try_start_0
    invoke-interface {p0, v0, v1}, Ltl;->W(J)Z

    .line 13
    .line 14
    .line 15
    move-result p1

    .line 16
    if-nez p1, :cond_0

    .line 17
    .line 18
    invoke-interface {p0}, Ltl;->f()Luk;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    iget-wide v0, p1, Luk;->X:J

    .line 23
    .line 24
    :cond_0
    invoke-interface {p0, v0, v1}, Ltl;->Y(J)[B

    .line 25
    .line 26
    .line 27
    move-result-object p0

    .line 28
    new-instance p1, Ljava/lang/String;

    .line 29
    .line 30
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 31
    .line 32
    invoke-direct {p1, p0, v0}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 33
    .line 34
    .line 35
    return-object p1

    .line 36
    :catch_0
    :cond_1
    const-string p0, ""

    .line 37
    .line 38
    return-object p0
.end method

.method public static synthetic f(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/StreamModule;->startDecoded$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic g(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/dsh/mobile/StreamModule;->start$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final jsonArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/WritableArray;
    .locals 5

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1}, Lorg/json/JSONArray;->length()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    const/4 v2, 0x0

    .line 10
    :goto_0
    if-ge v2, v1, :cond_5

    .line 11
    .line 12
    invoke-virtual {p1, v2}, Lorg/json/JSONArray;->get(I)Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object v3

    .line 16
    sget-object v4, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 17
    .line 18
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    if-eqz v4, :cond_0

    .line 23
    .line 24
    invoke-interface {v0}, Lcom/facebook/react/bridge/WritableArray;->pushNull()V

    .line 25
    .line 26
    .line 27
    goto :goto_1

    .line 28
    :cond_0
    instance-of v4, v3, Lorg/json/JSONObject;

    .line 29
    .line 30
    if-eqz v4, :cond_1

    .line 31
    .line 32
    check-cast v3, Lorg/json/JSONObject;

    .line 33
    .line 34
    invoke-direct {p0, v3}, Lcom/dsh/mobile/StreamModule;->jsonMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 39
    .line 40
    .line 41
    goto :goto_1

    .line 42
    :cond_1
    instance-of v4, v3, Lorg/json/JSONArray;

    .line 43
    .line 44
    if-eqz v4, :cond_2

    .line 45
    .line 46
    check-cast v3, Lorg/json/JSONArray;

    .line 47
    .line 48
    invoke-direct {p0, v3}, Lcom/dsh/mobile/StreamModule;->jsonArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/WritableArray;

    .line 49
    .line 50
    .line 51
    move-result-object v3

    .line 52
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/WritableArray;->pushArray(Lcom/facebook/react/bridge/ReadableArray;)V

    .line 53
    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_2
    instance-of v4, v3, Ljava/lang/Boolean;

    .line 57
    .line 58
    if-eqz v4, :cond_3

    .line 59
    .line 60
    check-cast v3, Ljava/lang/Boolean;

    .line 61
    .line 62
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 63
    .line 64
    .line 65
    move-result v3

    .line 66
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/WritableArray;->pushBoolean(Z)V

    .line 67
    .line 68
    .line 69
    goto :goto_1

    .line 70
    :cond_3
    instance-of v4, v3, Ljava/lang/Number;

    .line 71
    .line 72
    if-eqz v4, :cond_4

    .line 73
    .line 74
    check-cast v3, Ljava/lang/Number;

    .line 75
    .line 76
    invoke-virtual {v3}, Ljava/lang/Number;->doubleValue()D

    .line 77
    .line 78
    .line 79
    move-result-wide v3

    .line 80
    invoke-interface {v0, v3, v4}, Lcom/facebook/react/bridge/WritableArray;->pushDouble(D)V

    .line 81
    .line 82
    .line 83
    goto :goto_1

    .line 84
    :cond_4
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    invoke-interface {v0, v3}, Lcom/facebook/react/bridge/WritableArray;->pushString(Ljava/lang/String;)V

    .line 89
    .line 90
    .line 91
    :goto_1
    add-int/lit8 v2, v2, 0x1

    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_5
    return-object v0
.end method

.method private final jsonMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;
    .locals 5

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v2

    .line 13
    if-eqz v2, :cond_5

    .line 14
    .line 15
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    check-cast v2, Ljava/lang/String;

    .line 20
    .line 21
    invoke-virtual {p1, v2}, Lorg/json/JSONObject;->get(Ljava/lang/String;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    sget-object v4, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 26
    .line 27
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    if-eqz v4, :cond_0

    .line 32
    .line 33
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/WritableMap;->putNull(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    goto :goto_0

    .line 40
    :cond_0
    instance-of v4, v3, Lorg/json/JSONObject;

    .line 41
    .line 42
    if-eqz v4, :cond_1

    .line 43
    .line 44
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 45
    .line 46
    .line 47
    check-cast v3, Lorg/json/JSONObject;

    .line 48
    .line 49
    invoke-direct {p0, v3}, Lcom/dsh/mobile/StreamModule;->jsonMap(Lorg/json/JSONObject;)Lcom/facebook/react/bridge/WritableMap;

    .line 50
    .line 51
    .line 52
    move-result-object v3

    .line 53
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putMap(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 54
    .line 55
    .line 56
    goto :goto_0

    .line 57
    :cond_1
    instance-of v4, v3, Lorg/json/JSONArray;

    .line 58
    .line 59
    if-eqz v4, :cond_2

    .line 60
    .line 61
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    check-cast v3, Lorg/json/JSONArray;

    .line 65
    .line 66
    invoke-direct {p0, v3}, Lcom/dsh/mobile/StreamModule;->jsonArray(Lorg/json/JSONArray;)Lcom/facebook/react/bridge/WritableArray;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_2
    instance-of v4, v3, Ljava/lang/Boolean;

    .line 75
    .line 76
    if-eqz v4, :cond_3

    .line 77
    .line 78
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 79
    .line 80
    .line 81
    check-cast v3, Ljava/lang/Boolean;

    .line 82
    .line 83
    invoke-virtual {v3}, Ljava/lang/Boolean;->booleanValue()Z

    .line 84
    .line 85
    .line 86
    move-result v3

    .line 87
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putBoolean(Ljava/lang/String;Z)V

    .line 88
    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_3
    instance-of v4, v3, Ljava/lang/Number;

    .line 92
    .line 93
    if-eqz v4, :cond_4

    .line 94
    .line 95
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 96
    .line 97
    .line 98
    check-cast v3, Ljava/lang/Number;

    .line 99
    .line 100
    invoke-virtual {v3}, Ljava/lang/Number;->doubleValue()D

    .line 101
    .line 102
    .line 103
    move-result-wide v3

    .line 104
    invoke-interface {v0, v2, v3, v4}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 105
    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_4
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 109
    .line 110
    .line 111
    invoke-virtual {v3}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 112
    .line 113
    .line 114
    move-result-object v3

    .line 115
    invoke-interface {v0, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 116
    .line 117
    .line 118
    goto :goto_0

    .line 119
    :cond_5
    return-object v0
.end method

.method private final jsonObjectToMap(Lorg/json/JSONObject;)Ljava/util/Map;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lorg/json/JSONObject;",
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
    sget-object p0, Lwk0;->W:Lwk0;

    .line 4
    .line 5
    return-object p0

    .line 6
    :cond_0
    new-instance p0, Ljava/util/LinkedHashMap;

    .line 7
    .line 8
    invoke-direct {p0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 9
    .line 10
    .line 11
    invoke-virtual {p1}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_1

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    check-cast v1, Ljava/lang/String;

    .line 26
    .line 27
    invoke-virtual {p1, v1}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-interface {p0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_1
    return-object p0
.end method

.method private final noteSettledFrame(Lcom/dsh/mobile/StreamModule$Decoder;Lorg/json/JSONObject;)V
    .locals 8

    .line 1
    const-string p0, "type"

    .line 2
    .line 3
    invoke-virtual {p2, p0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    const-string v0, "session/body"

    .line 8
    .line 9
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    const-string p0, "sessionId"

    .line 16
    .line 17
    invoke-virtual {p2, p0}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    const-string p0, "delta"

    .line 22
    .line 23
    invoke-virtual {p2, p0}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    if-eqz p0, :cond_0

    .line 28
    .line 29
    const-string v0, "seq"

    .line 30
    .line 31
    const-wide/16 v3, -0x1

    .line 32
    .line 33
    invoke-virtual {p2, v0, v3, v4}, Lorg/json/JSONObject;->optLong(Ljava/lang/String;J)J

    .line 34
    .line 35
    .line 36
    move-result-wide v4

    .line 37
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 38
    .line 39
    .line 40
    invoke-interface {v2}, Ljava/lang/CharSequence;->length()I

    .line 41
    .line 42
    .line 43
    move-result p2

    .line 44
    if-eqz p2, :cond_0

    .line 45
    .line 46
    const-wide/16 v0, 0x0

    .line 47
    .line 48
    cmp-long p2, v4, v0

    .line 49
    .line 50
    if-gez p2, :cond_1

    .line 51
    .line 52
    :cond_0
    return-void

    .line 53
    :cond_1
    invoke-virtual {p1}, Lcom/dsh/mobile/StreamModule$Decoder;->getSettledSeq()Ljava/util/concurrent/ConcurrentHashMap;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    invoke-virtual {p2, v2, v0}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    check-cast p2, Ljava/lang/Long;

    .line 66
    .line 67
    if-eqz p2, :cond_2

    .line 68
    .line 69
    invoke-virtual {p2}, Ljava/lang/Long;->longValue()J

    .line 70
    .line 71
    .line 72
    move-result-wide v0

    .line 73
    const-wide/16 v6, 0x1

    .line 74
    .line 75
    add-long/2addr v0, v6

    .line 76
    cmp-long v0, v4, v0

    .line 77
    .line 78
    if-lez v0, :cond_2

    .line 79
    .line 80
    const/4 v0, 0x1

    .line 81
    :goto_0
    move v6, v0

    .line 82
    goto :goto_1

    .line 83
    :cond_2
    const/4 v0, 0x0

    .line 84
    goto :goto_0

    .line 85
    :goto_1
    if-eqz p2, :cond_3

    .line 86
    .line 87
    invoke-virtual {p2}, Ljava/lang/Long;->longValue()J

    .line 88
    .line 89
    .line 90
    move-result-wide v0

    .line 91
    cmp-long p2, v4, v0

    .line 92
    .line 93
    if-lez p2, :cond_4

    .line 94
    .line 95
    :cond_3
    invoke-virtual {p1}, Lcom/dsh/mobile/StreamModule$Decoder;->getSettledSeq()Ljava/util/concurrent/ConcurrentHashMap;

    .line 96
    .line 97
    .line 98
    move-result-object p2

    .line 99
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 100
    .line 101
    .line 102
    move-result-object v0

    .line 103
    invoke-interface {p2, v2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 104
    .line 105
    .line 106
    :cond_4
    sget-object v0, Lcom/dsh/mobile/SettledLogStore;->INSTANCE:Lcom/dsh/mobile/SettledLogStore;

    .line 107
    .line 108
    invoke-virtual {p1}, Lcom/dsh/mobile/StreamModule$Decoder;->getSettledScope()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    invoke-virtual {p0}, Lorg/json/JSONObject;->toString()Ljava/lang/String;

    .line 113
    .line 114
    .line 115
    move-result-object v3

    .line 116
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 117
    .line 118
    .line 119
    invoke-virtual/range {v0 .. v6}, Lcom/dsh/mobile/SettledLogStore;->append(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;JZ)V

    .line 120
    .line 121
    .line 122
    return-void
.end method

.method private final runStream(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 19
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    move-object/from16 v1, p0

    .line 2
    .line 3
    move-object/from16 v2, p1

    .line 4
    .line 5
    const-string v0, "HTTP "

    .line 6
    .line 7
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 8
    .line 9
    invoke-virtual {v3, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v3

    .line 13
    if-nez v3, :cond_0

    .line 14
    .line 15
    return-void

    .line 16
    :cond_0
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->client:Loy1;

    .line 17
    .line 18
    move-object/from16 v4, p2

    .line 19
    .line 20
    move-object/from16 v5, p3

    .line 21
    .line 22
    move-object/from16 v6, p4

    .line 23
    .line 24
    move-object/from16 v7, p5

    .line 25
    .line 26
    invoke-direct {v1, v4, v5, v6, v7}, Lcom/dsh/mobile/StreamModule;->buildRequest(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)Lgd2;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 34
    .line 35
    .line 36
    new-instance v9, Ljb2;

    .line 37
    .line 38
    const/4 v10, 0x0

    .line 39
    invoke-direct {v9, v3, v4, v10}, Ljb2;-><init>(Loy1;Lgd2;Z)V

    .line 40
    .line 41
    .line 42
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 43
    .line 44
    invoke-interface {v3, v2, v9}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 48
    .line 49
    invoke-virtual {v3, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 50
    .line 51
    .line 52
    move-result v3

    .line 53
    if-nez v3, :cond_1

    .line 54
    .line 55
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 56
    .line 57
    invoke-virtual {v0, v2, v9}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    invoke-virtual {v9}, Ljb2;->c()V

    .line 61
    .line 62
    .line 63
    return-void

    .line 64
    :cond_1
    :try_start_0
    invoke-virtual {v9}, Ljb2;->e()Lqe2;

    .line 65
    .line 66
    .line 67
    move-result-object v11
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 68
    :try_start_1
    iget-object v3, v11, Lqe2;->d0:Lte2;

    .line 69
    .line 70
    iget v4, v11, Lqe2;->a0:I

    .line 71
    .line 72
    invoke-virtual {v11}, Lqe2;->e()Z

    .line 73
    .line 74
    .line 75
    move-result v5

    .line 76
    if-nez v5, :cond_3

    .line 77
    .line 78
    invoke-direct {v1, v3}, Lcom/dsh/mobile/StreamModule;->errorBodyOf(Lte2;)Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object v6

    .line 82
    iget-object v3, v11, Lqe2;->Z:Ljava/lang/String;

    .line 83
    .line 84
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 85
    .line 86
    .line 87
    move-result v5

    .line 88
    if-nez v5, :cond_2

    .line 89
    .line 90
    new-instance v3, Ljava/lang/StringBuilder;

    .line 91
    .line 92
    invoke-direct {v3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 93
    .line 94
    .line 95
    invoke-virtual {v3, v4}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 96
    .line 97
    .line 98
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    :cond_2
    const/16 v7, 0x8

    .line 103
    .line 104
    const/4 v8, 0x0

    .line 105
    const/4 v5, 0x0

    .line 106
    move/from16 v18, v4

    .line 107
    .line 108
    move-object v4, v3

    .line 109
    move/from16 v3, v18

    .line 110
    .line 111
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 112
    .line 113
    .line 114
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/StreamModule;->emitClose(Ljava/lang/String;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 115
    .line 116
    .line 117
    :try_start_2
    invoke-virtual {v11}, Lqe2;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 118
    .line 119
    .line 120
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 121
    .line 122
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 127
    .line 128
    if-eqz v0, :cond_19

    .line 129
    .line 130
    goto/16 :goto_6

    .line 131
    .line 132
    :cond_3
    move v0, v4

    .line 133
    :try_start_3
    iget-object v4, v1, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 134
    .line 135
    invoke-virtual {v4, v2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v4

    .line 139
    check-cast v4, Lcom/dsh/mobile/StreamModule$Decoder;

    .line 140
    .line 141
    const/4 v5, 0x1

    .line 142
    const/4 v6, 0x0

    .line 143
    if-eqz v4, :cond_7

    .line 144
    .line 145
    invoke-virtual {v4, v5}, Lcom/dsh/mobile/StreamModule$Decoder;->setOpened(Z)V

    .line 146
    .line 147
    .line 148
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 149
    .line 150
    .line 151
    move-result-wide v7

    .line 152
    invoke-virtual {v4, v7, v8}, Lcom/dsh/mobile/StreamModule$Decoder;->setLastFrameAt(J)V

    .line 153
    .line 154
    .line 155
    const-string v7, "x-dsh-heartbeat-ms"

    .line 156
    .line 157
    iget-object v8, v11, Lqe2;->c0:Lh31;

    .line 158
    .line 159
    invoke-virtual {v8, v7}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v7

    .line 163
    if-nez v7, :cond_4

    .line 164
    .line 165
    move-object v7, v6

    .line 166
    :cond_4
    const-wide/16 v12, 0x0

    .line 167
    .line 168
    if-eqz v7, :cond_5

    .line 169
    .line 170
    invoke-static {v7}, Lyq2;->h(Ljava/lang/String;)Ljava/lang/Long;

    .line 171
    .line 172
    .line 173
    move-result-object v7

    .line 174
    if-eqz v7, :cond_5

    .line 175
    .line 176
    invoke-virtual {v7}, Ljava/lang/Long;->longValue()J

    .line 177
    .line 178
    .line 179
    move-result-wide v7

    .line 180
    goto :goto_0

    .line 181
    :cond_5
    move-wide v7, v12

    .line 182
    :goto_0
    cmp-long v7, v7, v12

    .line 183
    .line 184
    if-lez v7, :cond_6

    .line 185
    .line 186
    move v7, v5

    .line 187
    goto :goto_1

    .line 188
    :cond_6
    move v7, v10

    .line 189
    :goto_1
    invoke-virtual {v4, v7}, Lcom/dsh/mobile/StreamModule$Decoder;->setHeartbeatSeen(Z)V

    .line 190
    .line 191
    .line 192
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getReplacing()Ljava/lang/String;

    .line 193
    .line 194
    .line 195
    move-result-object v7

    .line 196
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 197
    .line 198
    .line 199
    move-result v7

    .line 200
    if-lez v7, :cond_7

    .line 201
    .line 202
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getReplacing()Ljava/lang/String;

    .line 203
    .line 204
    .line 205
    move-result-object v7

    .line 206
    invoke-static {v7, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 207
    .line 208
    .line 209
    move-result v7

    .line 210
    if-nez v7, :cond_7

    .line 211
    .line 212
    invoke-virtual {v4}, Lcom/dsh/mobile/StreamModule$Decoder;->getReplacing()Ljava/lang/String;

    .line 213
    .line 214
    .line 215
    move-result-object v4

    .line 216
    invoke-direct {v1, v4, v10}, Lcom/dsh/mobile/StreamModule;->stopTransport(Ljava/lang/String;Z)V

    .line 217
    .line 218
    .line 219
    :cond_7
    invoke-direct {v1, v2, v0}, Lcom/dsh/mobile/StreamModule;->emitOpen(Ljava/lang/String;I)V

    .line 220
    .line 221
    .line 222
    if-nez v3, :cond_8

    .line 223
    .line 224
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/StreamModule;->emitClose(Ljava/lang/String;)V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 225
    .line 226
    .line 227
    :try_start_4
    invoke-virtual {v11}, Lqe2;->close()V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 228
    .line 229
    .line 230
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 231
    .line 232
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 233
    .line 234
    .line 235
    move-result-object v0

    .line 236
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 237
    .line 238
    if-eqz v0, :cond_19

    .line 239
    .line 240
    goto/16 :goto_6

    .line 241
    .line 242
    :cond_8
    :try_start_5
    invoke-virtual {v3}, Lte2;->source()Ltl;

    .line 243
    .line 244
    .line 245
    move-result-object v0

    .line 246
    new-instance v12, Ljava/util/ArrayList;

    .line 247
    .line 248
    invoke-direct {v12}, Ljava/util/ArrayList;-><init>()V

    .line 249
    .line 250
    .line 251
    :cond_9
    :goto_2
    invoke-interface {v0}, Ltl;->q()Ljava/lang/String;

    .line 252
    .line 253
    .line 254
    move-result-object v3

    .line 255
    if-nez v3, :cond_c

    .line 256
    .line 257
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 258
    .line 259
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 260
    .line 261
    .line 262
    move-result-object v0

    .line 263
    check-cast v0, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 264
    .line 265
    if-eqz v0, :cond_a

    .line 266
    .line 267
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->finishDrain()Ljava/util/List;

    .line 268
    .line 269
    .line 270
    move-result-object v0

    .line 271
    if-eqz v0, :cond_a

    .line 272
    .line 273
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 274
    .line 275
    .line 276
    move-result-object v0

    .line 277
    :goto_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 278
    .line 279
    .line 280
    move-result v3

    .line 281
    if-eqz v3, :cond_a

    .line 282
    .line 283
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 284
    .line 285
    .line 286
    move-result-object v3

    .line 287
    check-cast v3, Ljava/lang/String;

    .line 288
    .line 289
    invoke-direct {v1, v2, v3}, Lcom/dsh/mobile/StreamModule;->emitMessage(Ljava/lang/String;Ljava/lang/String;)V

    .line 290
    .line 291
    .line 292
    goto :goto_3

    .line 293
    :cond_a
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 294
    .line 295
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 296
    .line 297
    .line 298
    move-result v0

    .line 299
    if-eqz v0, :cond_b

    .line 300
    .line 301
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 302
    .line 303
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->contains(Ljava/lang/Object;)Z

    .line 304
    .line 305
    .line 306
    move-result v0

    .line 307
    if-eqz v0, :cond_b

    .line 308
    .line 309
    const-string v4, "stream ended"

    .line 310
    .line 311
    const/16 v7, 0x18

    .line 312
    .line 313
    const/4 v8, 0x0

    .line 314
    const/4 v3, 0x0

    .line 315
    const/4 v5, 0x0

    .line 316
    const/4 v6, 0x0

    .line 317
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 318
    .line 319
    .line 320
    :cond_b
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/StreamModule;->emitClose(Ljava/lang/String;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_0

    .line 321
    .line 322
    .line 323
    :try_start_6
    invoke-virtual {v11}, Lqe2;->close()V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_0
    .catchall {:try_start_6 .. :try_end_6} :catchall_2

    .line 324
    .line 325
    .line 326
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 327
    .line 328
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 329
    .line 330
    .line 331
    move-result-object v0

    .line 332
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 333
    .line 334
    if-eqz v0, :cond_19

    .line 335
    .line 336
    goto/16 :goto_6

    .line 337
    .line 338
    :cond_c
    :try_start_7
    invoke-virtual {v3}, Ljava/lang/String;->length()I

    .line 339
    .line 340
    .line 341
    move-result v4

    .line 342
    if-nez v4, :cond_13

    .line 343
    .line 344
    invoke-virtual {v12}, Ljava/util/ArrayList;->isEmpty()Z

    .line 345
    .line 346
    .line 347
    move-result v3

    .line 348
    if-nez v3, :cond_9

    .line 349
    .line 350
    const-string v13, "\n"

    .line 351
    .line 352
    const/16 v16, 0x0

    .line 353
    .line 354
    const/16 v17, 0x3e

    .line 355
    .line 356
    const/4 v14, 0x0

    .line 357
    const/4 v15, 0x0

    .line 358
    invoke-static/range {v12 .. v17}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 359
    .line 360
    .line 361
    move-result-object v3

    .line 362
    iget-object v4, v1, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 363
    .line 364
    invoke-virtual {v4, v2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 365
    .line 366
    .line 367
    move-result-object v4

    .line 368
    check-cast v4, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 369
    .line 370
    iget-object v7, v1, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 371
    .line 372
    invoke-virtual {v7, v2}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 373
    .line 374
    .line 375
    move-result v7

    .line 376
    if-eqz v7, :cond_d

    .line 377
    .line 378
    invoke-direct {v1, v2, v3}, Lcom/dsh/mobile/StreamModule;->emitMessage(Ljava/lang/String;Ljava/lang/String;)V

    .line 379
    .line 380
    .line 381
    goto :goto_4

    .line 382
    :cond_d
    if-eqz v4, :cond_e

    .line 383
    .line 384
    invoke-virtual {v4, v3}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->offer(Ljava/lang/String;)Lcom/dsh/mobile/StreamModule$Offer;

    .line 385
    .line 386
    .line 387
    move-result-object v4

    .line 388
    if-nez v4, :cond_f

    .line 389
    .line 390
    :cond_e
    sget-object v4, Lcom/dsh/mobile/StreamModule$Offer;->DIRECT:Lcom/dsh/mobile/StreamModule$Offer;

    .line 391
    .line 392
    :cond_f
    sget-object v7, Lcom/dsh/mobile/StreamModule$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 393
    .line 394
    invoke-virtual {v4}, Ljava/lang/Enum;->ordinal()I

    .line 395
    .line 396
    .line 397
    move-result v8

    .line 398
    aget v7, v7, v8

    .line 399
    .line 400
    if-eq v7, v5, :cond_11

    .line 401
    .line 402
    const/4 v3, 0x2

    .line 403
    if-eq v7, v3, :cond_10

    .line 404
    .line 405
    const/4 v3, 0x3

    .line 406
    if-eq v7, v3, :cond_12

    .line 407
    .line 408
    invoke-static {v4}, Loy3;->c(Ljava/lang/Object;)V

    .line 409
    .line 410
    .line 411
    throw v6

    .line 412
    :cond_10
    new-instance v0, Lcom/dsh/mobile/StreamModule$BufferOverflow;

    .line 413
    .line 414
    invoke-direct {v0}, Lcom/dsh/mobile/StreamModule$BufferOverflow;-><init>()V

    .line 415
    .line 416
    .line 417
    throw v0

    .line 418
    :cond_11
    invoke-direct {v1, v2, v3}, Lcom/dsh/mobile/StreamModule;->emitMessage(Ljava/lang/String;Ljava/lang/String;)V

    .line 419
    .line 420
    .line 421
    :cond_12
    :goto_4
    invoke-virtual {v12}, Ljava/util/ArrayList;->clear()V

    .line 422
    .line 423
    .line 424
    goto/16 :goto_2

    .line 425
    .line 426
    :cond_13
    const-string v4, ":"

    .line 427
    .line 428
    invoke-static {v3, v4, v10}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 429
    .line 430
    .line 431
    move-result v4

    .line 432
    if-nez v4, :cond_9

    .line 433
    .line 434
    const-string v4, "data"

    .line 435
    .line 436
    invoke-virtual {v3, v4}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 437
    .line 438
    .line 439
    move-result v4

    .line 440
    if-eqz v4, :cond_14

    .line 441
    .line 442
    const-string v3, ""

    .line 443
    .line 444
    invoke-virtual {v12, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 445
    .line 446
    .line 447
    goto/16 :goto_2

    .line 448
    .line 449
    :cond_14
    const-string v4, "data:"

    .line 450
    .line 451
    invoke-static {v3, v4, v10}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 452
    .line 453
    .line 454
    move-result v4

    .line 455
    if-eqz v4, :cond_9

    .line 456
    .line 457
    const/4 v4, 0x5

    .line 458
    invoke-virtual {v3, v4}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 459
    .line 460
    .line 461
    move-result-object v3

    .line 462
    const-string v4, " "

    .line 463
    .line 464
    invoke-static {v3, v4, v10}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 465
    .line 466
    .line 467
    move-result v4

    .line 468
    if-eqz v4, :cond_15

    .line 469
    .line 470
    invoke-virtual {v3, v5}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 471
    .line 472
    .line 473
    move-result-object v3

    .line 474
    :cond_15
    invoke-virtual {v12, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z
    :try_end_7
    .catchall {:try_start_7 .. :try_end_7} :catchall_0

    .line 475
    .line 476
    .line 477
    goto/16 :goto_2

    .line 478
    .line 479
    :catchall_0
    move-exception v0

    .line 480
    move-object v3, v0

    .line 481
    :try_start_8
    throw v3
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_1

    .line 482
    :catchall_1
    move-exception v0

    .line 483
    :try_start_9
    invoke-static {v11, v3}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 484
    .line 485
    .line 486
    throw v0
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_0
    .catchall {:try_start_9 .. :try_end_9} :catchall_2

    .line 487
    :catch_0
    move-exception v0

    .line 488
    :try_start_a
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 489
    .line 490
    invoke-virtual {v3, v2}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 491
    .line 492
    .line 493
    move-result-object v3

    .line 494
    if-ne v3, v9, :cond_18

    .line 495
    .line 496
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 497
    .line 498
    invoke-virtual {v3, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 499
    .line 500
    .line 501
    move-result-object v3

    .line 502
    check-cast v3, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 503
    .line 504
    if-eqz v3, :cond_16

    .line 505
    .line 506
    invoke-virtual {v3}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->finishDrain()Ljava/util/List;

    .line 507
    .line 508
    .line 509
    move-result-object v3

    .line 510
    if-eqz v3, :cond_16

    .line 511
    .line 512
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 513
    .line 514
    .line 515
    move-result-object v3

    .line 516
    :goto_5
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 517
    .line 518
    .line 519
    move-result v4

    .line 520
    if-eqz v4, :cond_16

    .line 521
    .line 522
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 523
    .line 524
    .line 525
    move-result-object v4

    .line 526
    check-cast v4, Ljava/lang/String;

    .line 527
    .line 528
    invoke-direct {v1, v2, v4}, Lcom/dsh/mobile/StreamModule;->emitMessage(Ljava/lang/String;Ljava/lang/String;)V

    .line 529
    .line 530
    .line 531
    goto :goto_5

    .line 532
    :cond_16
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 533
    .line 534
    .line 535
    move-result-object v3

    .line 536
    if-nez v3, :cond_17

    .line 537
    .line 538
    invoke-virtual {v0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 539
    .line 540
    .line 541
    move-result-object v3

    .line 542
    :cond_17
    move-object v4, v3

    .line 543
    const/16 v7, 0x18

    .line 544
    .line 545
    const/4 v8, 0x0

    .line 546
    const/4 v3, 0x0

    .line 547
    const/4 v5, 0x0

    .line 548
    const/4 v6, 0x0

    .line 549
    invoke-static/range {v1 .. v8}, Lcom/dsh/mobile/StreamModule;->emitError$default(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;ILjava/lang/String;ZLjava/lang/String;ILjava/lang/Object;)V

    .line 550
    .line 551
    .line 552
    invoke-direct/range {p0 .. p1}, Lcom/dsh/mobile/StreamModule;->emitClose(Ljava/lang/String;)V
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_2

    .line 553
    .line 554
    .line 555
    :cond_18
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 556
    .line 557
    invoke-virtual {v0, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 558
    .line 559
    .line 560
    move-result-object v0

    .line 561
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 562
    .line 563
    if-eqz v0, :cond_19

    .line 564
    .line 565
    :goto_6
    invoke-interface {v0, v10}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 566
    .line 567
    .line 568
    :cond_19
    iget-object v0, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 569
    .line 570
    invoke-virtual {v0, v2, v9}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 571
    .line 572
    .line 573
    return-void

    .line 574
    :catchall_2
    move-exception v0

    .line 575
    iget-object v3, v1, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 576
    .line 577
    invoke-virtual {v3, v2}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 578
    .line 579
    .line 580
    move-result-object v3

    .line 581
    check-cast v3, Ljava/util/concurrent/ScheduledFuture;

    .line 582
    .line 583
    if-eqz v3, :cond_1a

    .line 584
    .line 585
    invoke-interface {v3, v10}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 586
    .line 587
    .line 588
    :cond_1a
    iget-object v1, v1, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 589
    .line 590
    invoke-virtual {v1, v2, v9}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 591
    .line 592
    .line 593
    throw v0
.end method

.method private final scheduleDelivery()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->foreground:Z

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->scheduled:Z

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z

    .line 13
    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 17
    .line 18
    invoke-virtual {v1}, Lpa;->isEmpty()Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-nez v1, :cond_0

    .line 23
    .line 24
    const/4 v1, 0x1

    .line 25
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->scheduled:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 26
    .line 27
    monitor-exit v0

    .line 28
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->main:Landroid/os/Handler;

    .line 29
    .line 30
    new-instance v1, Lpm2;

    .line 31
    .line 32
    const/4 v2, 0x3

    .line 33
    invoke-direct {v1, p0, v2}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :cond_0
    monitor-exit v0

    .line 41
    return-void

    .line 42
    :catchall_0
    move-exception p0

    .line 43
    monitor-exit v0

    .line 44
    throw p0
.end method

.method private static final scheduleDelivery$lambda$1(Lcom/dsh/mobile/StreamModule;)V
    .locals 9

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createArray()Lcom/facebook/react/bridge/WritableArray;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 6
    .line 7
    monitor-enter v1

    .line 8
    const/4 v2, 0x0

    .line 9
    :try_start_0
    iput-boolean v2, p0, Lcom/dsh/mobile/StreamModule;->scheduled:Z

    .line 10
    .line 11
    iget-boolean v3, p0, Lcom/dsh/mobile/StreamModule;->foreground:Z

    .line 12
    .line 13
    if-eqz v3, :cond_3

    .line 14
    .line 15
    iget-boolean v3, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z

    .line 16
    .line 17
    if-nez v3, :cond_3

    .line 18
    .line 19
    iget-object v3, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 20
    .line 21
    invoke-virtual {v3}, Lpa;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result v3

    .line 25
    if-nez v3, :cond_3

    .line 26
    .line 27
    iget-object v3, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 28
    .line 29
    invoke-virtual {v3}, Lpa;->b()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    const/16 v4, 0x18

    .line 34
    .line 35
    invoke-static {v4, v3}, Ljava/lang/Math;->min(II)I

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    move v4, v2

    .line 40
    :goto_0
    if-ge v4, v3, :cond_1

    .line 41
    .line 42
    iget-object v5, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 43
    .line 44
    invoke-virtual {v5}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 45
    .line 46
    .line 47
    move-result-object v5

    .line 48
    check-cast v5, Li12;

    .line 49
    .line 50
    iget-object v6, v5, Li12;->W:Ljava/lang/Object;

    .line 51
    .line 52
    check-cast v6, Ljava/lang/String;

    .line 53
    .line 54
    iget-object v5, v5, Li12;->X:Ljava/lang/Object;

    .line 55
    .line 56
    check-cast v5, Lcom/facebook/react/bridge/WritableMap;

    .line 57
    .line 58
    iget v7, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 59
    .line 60
    const-string v8, "_bytes"

    .line 61
    .line 62
    invoke-interface {v5, v8}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 63
    .line 64
    .line 65
    move-result v8

    .line 66
    if-eqz v8, :cond_0

    .line 67
    .line 68
    const-string v8, "_bytes"

    .line 69
    .line 70
    invoke-interface {v5, v8}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 71
    .line 72
    .line 73
    move-result v8

    .line 74
    goto :goto_1

    .line 75
    :cond_0
    move v8, v2

    .line 76
    :goto_1
    sub-int/2addr v7, v8

    .line 77
    iput v7, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 78
    .line 79
    const-string v7, "event"

    .line 80
    .line 81
    invoke-interface {v5, v7, v6}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-interface {v0, v5}, Lcom/facebook/react/bridge/WritableArray;->pushMap(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 85
    .line 86
    .line 87
    add-int/lit8 v4, v4, 0x1

    .line 88
    .line 89
    goto :goto_0

    .line 90
    :cond_1
    iget v2, p0, Lcom/dsh/mobile/StreamModule;->delivery:I

    .line 91
    .line 92
    const/4 v3, 0x1

    .line 93
    add-int/2addr v2, v3

    .line 94
    iput v2, p0, Lcom/dsh/mobile/StreamModule;->delivery:I

    .line 95
    .line 96
    iput-boolean v3, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 97
    .line 98
    monitor-exit v1

    .line 99
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 100
    .line 101
    .line 102
    move-result-object v1

    .line 103
    invoke-virtual {v1}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 104
    .line 105
    .line 106
    move-result v1

    .line 107
    if-nez v1, :cond_2

    .line 108
    .line 109
    return-void

    .line 110
    :cond_2
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 111
    .line 112
    .line 113
    move-result-object p0

    .line 114
    const-class v1, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 115
    .line 116
    invoke-virtual {p0, v1}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 117
    .line 118
    .line 119
    move-result-object p0

    .line 120
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 121
    .line 122
    const-string v1, "dsh.stream.batch"

    .line 123
    .line 124
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 125
    .line 126
    .line 127
    move-result-object v3

    .line 128
    const-string v4, "delivery"

    .line 129
    .line 130
    invoke-interface {v3, v4, v2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 131
    .line 132
    .line 133
    const-string v2, "events"

    .line 134
    .line 135
    invoke-interface {v3, v2, v0}, Lcom/facebook/react/bridge/WritableMap;->putArray(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 136
    .line 137
    .line 138
    invoke-interface {p0, v1, v3}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 139
    .line 140
    .line 141
    return-void

    .line 142
    :cond_3
    monitor-exit v1

    .line 143
    return-void

    .line 144
    :catchall_0
    move-exception p0

    .line 145
    monitor-exit v1

    .line 146
    throw p0
.end method

.method private static final setActive$lambda$3(Lcom/dsh/mobile/StreamModule$StreamBuffer;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;)V
    .locals 1

    .line 1
    :goto_0
    :try_start_0
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->nextForFlush()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    invoke-direct {p1, p2, v0}, Lcom/dsh/mobile/StreamModule;->emitMessage(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 9
    .line 10
    .line 11
    goto :goto_0

    .line 12
    :catchall_0
    move-exception p1

    .line 13
    invoke-virtual {p0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->endFlush()V

    .line 14
    .line 15
    .line 16
    throw p1
.end method

.method private static final start$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 6

    .line 1
    const-string v3, "GET"

    .line 2
    .line 3
    const/4 v4, 0x0

    .line 4
    move-object v0, p0

    .line 5
    move-object v1, p1

    .line 6
    move-object v2, p2

    .line 7
    move-object v5, p3

    .line 8
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/StreamModule;->runStream(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final startDecoded$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 6

    .line 1
    const-string v3, "GET"

    .line 2
    .line 3
    const/4 v4, 0x0

    .line 4
    move-object v0, p0

    .line 5
    move-object v1, p1

    .line 6
    move-object v2, p2

    .line 7
    move-object v5, p3

    .line 8
    invoke-direct/range {v0 .. v5}, Lcom/dsh/mobile/StreamModule;->runStream(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final startRequest$lambda$1(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/StreamModule;->runStream(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final stopTransport(Ljava/lang/String;Z)V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->remove(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 7
    .line 8
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    check-cast v0, Lvm;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    check-cast v0, Ljb2;

    .line 17
    .line 18
    invoke-virtual {v0}, Ljb2;->c()V

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 22
    .line 23
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    check-cast v0, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 28
    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancel()V

    .line 32
    .line 33
    .line 34
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 35
    .line 36
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->watchdogs:Ljava/util/concurrent/ConcurrentHashMap;

    .line 40
    .line 41
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    check-cast v0, Ljava/util/concurrent/ScheduledFuture;

    .line 46
    .line 47
    const/4 v1, 0x0

    .line 48
    if-eqz v0, :cond_2

    .line 49
    .line 50
    invoke-interface {v0, v1}, Ljava/util/concurrent/Future;->cancel(Z)Z

    .line 51
    .line 52
    .line 53
    :cond_2
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 54
    .line 55
    monitor-enter v0

    .line 56
    if-eqz p2, :cond_3

    .line 57
    .line 58
    :try_start_0
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 59
    .line 60
    new-instance v2, Ldq2;

    .line 61
    .line 62
    invoke-direct {v2, p1, v1}, Ldq2;-><init>(Ljava/lang/String;B)V

    .line 63
    .line 64
    .line 65
    invoke-static {p2, v2}, Lv20;->r(Ljava/util/List;Lkotlin/jvm/functions/Function1;)V

    .line 66
    .line 67
    .line 68
    :cond_3
    iget-object p1, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 69
    .line 70
    invoke-virtual {p1}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->isEmpty()Z

    .line 71
    .line 72
    .line 73
    move-result p1

    .line 74
    if-eqz p1, :cond_4

    .line 75
    .line 76
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z

    .line 77
    .line 78
    iget p1, p0, Lcom/dsh/mobile/StreamModule;->delivery:I

    .line 79
    .line 80
    add-int/lit8 p1, p1, 0x1

    .line 81
    .line 82
    iput p1, p0, Lcom/dsh/mobile/StreamModule;->delivery:I

    .line 83
    .line 84
    :cond_4
    iget-object p1, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 85
    .line 86
    invoke-virtual {p1}, Ljava/util/AbstractList;->iterator()Ljava/util/Iterator;

    .line 87
    .line 88
    .line 89
    move-result-object p1

    .line 90
    move p2, v1

    .line 91
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    if-eqz v2, :cond_6

    .line 96
    .line 97
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 98
    .line 99
    .line 100
    move-result-object v2

    .line 101
    check-cast v2, Li12;

    .line 102
    .line 103
    iget-object v3, v2, Li12;->X:Ljava/lang/Object;

    .line 104
    .line 105
    check-cast v3, Lcom/facebook/react/bridge/WritableMap;

    .line 106
    .line 107
    const-string v4, "_bytes"

    .line 108
    .line 109
    invoke-interface {v3, v4}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 110
    .line 111
    .line 112
    move-result v3

    .line 113
    if-eqz v3, :cond_5

    .line 114
    .line 115
    iget-object v2, v2, Li12;->X:Ljava/lang/Object;

    .line 116
    .line 117
    check-cast v2, Lcom/facebook/react/bridge/WritableMap;

    .line 118
    .line 119
    const-string v3, "_bytes"

    .line 120
    .line 121
    invoke-interface {v2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 122
    .line 123
    .line 124
    move-result v2

    .line 125
    goto :goto_1

    .line 126
    :cond_5
    move v2, v1

    .line 127
    :goto_1
    add-int/2addr p2, v2

    .line 128
    goto :goto_0

    .line 129
    :cond_6
    iput p2, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 130
    .line 131
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 132
    .line 133
    invoke-virtual {p0}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 134
    .line 135
    .line 136
    monitor-exit v0

    .line 137
    return-void

    .line 138
    :catchall_0
    move-exception p0

    .line 139
    monitor-exit v0

    .line 140
    throw p0
.end method

.method private static final stopTransport$lambda$0$0(Ljava/lang/String;Li12;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 5
    .line 6
    check-cast p1, Lcom/facebook/react/bridge/WritableMap;

    .line 7
    .line 8
    const-string v0, "streamId"

    .line 9
    .line 10
    invoke-interface {p1, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-static {p1, p0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    move-result p0

    .line 18
    return p0
.end method


# virtual methods
.method public final acknowledge(I)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget v1, p0, Lcom/dsh/mobile/StreamModule;->delivery:I

    .line 5
    .line 6
    if-ne p1, v1, :cond_0

    .line 7
    .line 8
    iget-boolean p1, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z

    .line 9
    .line 10
    if-eqz p1, :cond_0

    .line 11
    .line 12
    const/4 p1, 0x0

    .line 13
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule;->awaitingAck:Z

    .line 14
    .line 15
    iget-object p1, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 16
    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    .line 20
    monitor-exit v0

    .line 21
    invoke-direct {p0}, Lcom/dsh/mobile/StreamModule;->scheduleDelivery()V

    .line 22
    .line 23
    .line 24
    return-void

    .line 25
    :cond_0
    monitor-exit v0

    .line 26
    return-void

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    monitor-exit v0

    .line 29
    throw p0
.end method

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

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHStream"

    .line 2
    .line 3
    return-object p0
.end method

.method public invalidate()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    check-cast v1, Lvm;

    .line 25
    .line 26
    check-cast v1, Ljb2;

    .line 27
    .line 28
    invoke-virtual {v1}, Ljb2;->c()V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->calls:Ljava/util/concurrent/ConcurrentHashMap;

    .line 33
    .line 34
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 35
    .line 36
    .line 37
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    invoke-virtual {v0, p0}, Lcom/facebook/react/bridge/ReactContext;->removeLifecycleEventListener(Lcom/facebook/react/bridge/LifecycleEventListener;)V

    .line 42
    .line 43
    .line 44
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 45
    .line 46
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->clear()V

    .line 47
    .line 48
    .line 49
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 50
    .line 51
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->values()Ljava/util/Collection;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-interface {v0}, Ljava/util/Collection;->iterator()Ljava/util/Iterator;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 60
    .line 61
    .line 62
    move-result v1

    .line 63
    if-eqz v1, :cond_1

    .line 64
    .line 65
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 70
    .line 71
    .line 72
    check-cast v1, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 73
    .line 74
    invoke-virtual {v1}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancel()V

    .line 75
    .line 76
    .line 77
    goto :goto_1

    .line 78
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 79
    .line 80
    invoke-virtual {v0}, Ljava/util/concurrent/ConcurrentHashMap;->clear()V

    .line 81
    .line 82
    .line 83
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 84
    .line 85
    monitor-enter v0

    .line 86
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule;->outbox:Lpa;

    .line 87
    .line 88
    invoke-virtual {v1}, Lpa;->clear()V

    .line 89
    .line 90
    .line 91
    const/4 v1, 0x0

    .line 92
    iput v1, p0, Lcom/dsh/mobile/StreamModule;->outboxBytes:I

    .line 93
    .line 94
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 95
    .line 96
    invoke-virtual {v1}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 97
    .line 98
    .line 99
    monitor-exit v0

    .line 100
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->watch:Ljava/util/concurrent/ScheduledExecutorService;

    .line 101
    .line 102
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 103
    .line 104
    .line 105
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 106
    .line 107
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;

    .line 108
    .line 109
    .line 110
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 111
    .line 112
    .line 113
    return-void

    .line 114
    :catchall_0
    move-exception p0

    .line 115
    monitor-exit v0

    .line 116
    throw p0
.end method

.method public onHostDestroy()V
    .locals 0

    .line 1
    return-void
.end method

.method public onHostPause()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x0

    .line 5
    :try_start_0
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->foreground:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 6
    .line 7
    monitor-exit v0

    .line 8
    return-void

    .line 9
    :catchall_0
    move-exception p0

    .line 10
    monitor-exit v0

    .line 11
    throw p0
.end method

.method public onHostResume()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->outboxLock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x1

    .line 5
    :try_start_0
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule;->foreground:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 6
    .line 7
    monitor-exit v0

    .line 8
    invoke-direct {p0}, Lcom/dsh/mobile/StreamModule;->scheduleDelivery()V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :catchall_0
    move-exception p0

    .line 13
    monitor-exit v0

    .line 14
    throw p0
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final setActive(Ljava/lang/String;Z)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    if-nez v0, :cond_0

    .line 14
    .line 15
    new-instance v0, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 16
    .line 17
    iget-object v2, p0, Lcom/dsh/mobile/StreamModule;->decoders:Ljava/util/concurrent/ConcurrentHashMap;

    .line 18
    .line 19
    invoke-virtual {v2, p1}, Ljava/util/concurrent/ConcurrentHashMap;->containsKey(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result v2

    .line 23
    xor-int/2addr v2, v1

    .line 24
    invoke-direct {v0, v2}, Lcom/dsh/mobile/StreamModule$StreamBuffer;-><init>(Z)V

    .line 25
    .line 26
    .line 27
    iget-object v2, p0, Lcom/dsh/mobile/StreamModule;->buffers:Ljava/util/concurrent/ConcurrentHashMap;

    .line 28
    .line 29
    invoke-virtual {v2, p1, v0}, Ljava/util/concurrent/ConcurrentHashMap;->putIfAbsent(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    check-cast v2, Lcom/dsh/mobile/StreamModule$StreamBuffer;

    .line 34
    .line 35
    if-eqz v2, :cond_0

    .line 36
    .line 37
    move-object v0, v2

    .line 38
    :cond_0
    if-nez p2, :cond_1

    .line 39
    .line 40
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->getMonitor()Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    move-result-object p0

    .line 44
    monitor-enter p0

    .line 45
    :try_start_0
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->setBuffering(Z)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 46
    .line 47
    .line 48
    monitor-exit p0

    .line 49
    return-void

    .line 50
    :catchall_0
    move-exception p1

    .line 51
    monitor-exit p0

    .line 52
    throw p1

    .line 53
    :cond_1
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->getMonitor()Ljava/lang/Object;

    .line 54
    .line 55
    .line 56
    move-result-object p2

    .line 57
    monitor-enter p2

    .line 58
    const/4 v2, 0x0

    .line 59
    :try_start_1
    invoke-virtual {v0, v2}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->setBuffering(Z)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->beginFlush()Z

    .line 63
    .line 64
    .line 65
    move-result v2
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 66
    monitor-exit p2

    .line 67
    if-nez v2, :cond_2

    .line 68
    .line 69
    return-void

    .line 70
    :cond_2
    :try_start_2
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 71
    .line 72
    new-instance v2, Lcom/dsh/mobile/l;

    .line 73
    .line 74
    invoke-direct {v2, v0, p0, p1, v1}, Lcom/dsh/mobile/l;-><init>(Ljava/lang/Object;Lcom/dsh/mobile/StreamModule;Ljava/lang/String;B)V

    .line 75
    .line 76
    .line 77
    invoke-interface {p2, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_2
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_2 .. :try_end_2} :catch_0

    .line 78
    .line 79
    .line 80
    return-void

    .line 81
    :catch_0
    invoke-virtual {v0}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->endFlush()V

    .line 82
    .line 83
    .line 84
    return-void

    .line 85
    :catchall_1
    move-exception p0

    .line 86
    monitor-exit p2

    .line 87
    throw p0
.end method

.method public final start(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    :cond_0
    return-void

    .line 20
    :cond_1
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/StreamModule;->stop(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 24
    .line 25
    invoke-virtual {v0, p1}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->add(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    if-eqz p3, :cond_6

    .line 29
    .line 30
    invoke-interface {p3}, Lcom/facebook/react/bridge/ReadableMap;->toHashMap()Ljava/util/HashMap;

    .line 31
    .line 32
    .line 33
    move-result-object p3

    .line 34
    if-eqz p3, :cond_6

    .line 35
    .line 36
    new-instance v0, Ljava/util/ArrayList;

    .line 37
    .line 38
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 39
    .line 40
    .line 41
    invoke-interface {p3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 42
    .line 43
    .line 44
    move-result-object p3

    .line 45
    invoke-interface {p3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 46
    .line 47
    .line 48
    move-result-object p3

    .line 49
    :cond_2
    :goto_0
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-eqz v1, :cond_5

    .line 54
    .line 55
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    check-cast v1, Ljava/util/Map$Entry;

    .line 60
    .line 61
    invoke-interface {v1}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    check-cast v2, Ljava/lang/String;

    .line 66
    .line 67
    invoke-interface {v1}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    instance-of v3, v1, Ljava/lang/String;

    .line 72
    .line 73
    const/4 v4, 0x0

    .line 74
    if-eqz v3, :cond_3

    .line 75
    .line 76
    check-cast v1, Ljava/lang/String;

    .line 77
    .line 78
    goto :goto_1

    .line 79
    :cond_3
    move-object v1, v4

    .line 80
    :goto_1
    if-eqz v1, :cond_4

    .line 81
    .line 82
    new-instance v4, Li12;

    .line 83
    .line 84
    invoke-direct {v4, v2, v1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 85
    .line 86
    .line 87
    :cond_4
    if-eqz v4, :cond_2

    .line 88
    .line 89
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 90
    .line 91
    .line 92
    goto :goto_0

    .line 93
    :cond_5
    invoke-static {v0}, Lfp1;->j(Ljava/util/ArrayList;)Ljava/util/Map;

    .line 94
    .line 95
    .line 96
    move-result-object p3

    .line 97
    :goto_2
    move-object v4, p3

    .line 98
    goto :goto_3

    .line 99
    :cond_6
    sget-object p3, Lwk0;->W:Lwk0;

    .line 100
    .line 101
    goto :goto_2

    .line 102
    :goto_3
    iget-object p3, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 103
    .line 104
    new-instance v0, Lcq2;

    .line 105
    .line 106
    const/4 v5, 0x1

    .line 107
    move-object v1, p0

    .line 108
    move-object v2, p1

    .line 109
    move-object v3, p2

    .line 110
    invoke-direct/range {v0 .. v5}, Lcq2;-><init>(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;B)V

    .line 111
    .line 112
    .line 113
    invoke-interface {p3, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 114
    .line 115
    .line 116
    return-void
.end method

.method public final startDecoded(Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;)V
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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    :try_start_0
    new-instance v0, Lorg/json/JSONObject;

    .line 11
    .line 12
    invoke-direct {v0, p4}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/StreamModule;->stop(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    iget-object p4, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 19
    .line 20
    invoke-virtual {p4, p1}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->add(Ljava/lang/Object;)Z

    .line 21
    .line 22
    .line 23
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->armDecoder(Ljava/lang/String;Lorg/json/JSONObject;)Z

    .line 24
    .line 25
    .line 26
    move-result p4

    .line 27
    if-eqz p4, :cond_5

    .line 28
    .line 29
    if-eqz p3, :cond_4

    .line 30
    .line 31
    invoke-interface {p3}, Lcom/facebook/react/bridge/ReadableMap;->toHashMap()Ljava/util/HashMap;

    .line 32
    .line 33
    .line 34
    move-result-object p3

    .line 35
    if-eqz p3, :cond_4

    .line 36
    .line 37
    new-instance p4, Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-direct {p4}, Ljava/util/ArrayList;-><init>()V

    .line 40
    .line 41
    .line 42
    invoke-interface {p3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 43
    .line 44
    .line 45
    move-result-object p3

    .line 46
    invoke-interface {p3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 47
    .line 48
    .line 49
    move-result-object p3

    .line 50
    :cond_0
    :goto_0
    invoke-interface {p3}, Ljava/util/Iterator;->hasNext()Z

    .line 51
    .line 52
    .line 53
    move-result v0

    .line 54
    if-eqz v0, :cond_3

    .line 55
    .line 56
    invoke-interface {p3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    check-cast v0, Ljava/util/Map$Entry;

    .line 61
    .line 62
    invoke-interface {v0}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v1

    .line 66
    check-cast v1, Ljava/lang/String;

    .line 67
    .line 68
    invoke-interface {v0}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    instance-of v2, v0, Ljava/lang/String;

    .line 73
    .line 74
    const/4 v3, 0x0

    .line 75
    if-eqz v2, :cond_1

    .line 76
    .line 77
    check-cast v0, Ljava/lang/String;

    .line 78
    .line 79
    goto :goto_1

    .line 80
    :cond_1
    move-object v0, v3

    .line 81
    :goto_1
    if-eqz v0, :cond_2

    .line 82
    .line 83
    new-instance v3, Li12;

    .line 84
    .line 85
    invoke-direct {v3, v1, v0}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 86
    .line 87
    .line 88
    :cond_2
    if-eqz v3, :cond_0

    .line 89
    .line 90
    invoke-virtual {p4, v3}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_3
    invoke-static {p4}, Lfp1;->j(Ljava/util/ArrayList;)Ljava/util/Map;

    .line 95
    .line 96
    .line 97
    move-result-object p3

    .line 98
    :goto_2
    move-object v4, p3

    .line 99
    goto :goto_3

    .line 100
    :cond_4
    sget-object p3, Lwk0;->W:Lwk0;

    .line 101
    .line 102
    goto :goto_2

    .line 103
    :goto_3
    iget-object p3, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 104
    .line 105
    new-instance v0, Lcq2;

    .line 106
    .line 107
    const/4 v5, 0x0

    .line 108
    move-object v1, p0

    .line 109
    move-object v2, p1

    .line 110
    move-object v3, p2

    .line 111
    invoke-direct/range {v0 .. v5}, Lcq2;-><init>(Lcom/dsh/mobile/StreamModule;Ljava/lang/String;Ljava/lang/String;Ljava/util/Map;B)V

    .line 112
    .line 113
    .line 114
    invoke-interface {p3, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 115
    .line 116
    .line 117
    :catch_0
    :cond_5
    return-void
.end method

.method public final startRequest(Ljava/lang/String;Ljava/lang/String;)V
    .locals 9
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
    new-instance v0, Lorg/json/JSONObject;

    .line 8
    .line 9
    invoke-direct {v0, p2}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 10
    .line 11
    .line 12
    const-string p2, "url"

    .line 13
    .line 14
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v4

    .line 18
    invoke-virtual {p1}, Ljava/lang/String;->length()I

    .line 19
    .line 20
    .line 21
    move-result p2

    .line 22
    if-eqz p2, :cond_4

    .line 23
    .line 24
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v4}, Ljava/lang/String;->length()I

    .line 28
    .line 29
    .line 30
    move-result p2

    .line 31
    if-eqz p2, :cond_4

    .line 32
    .line 33
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/StreamModule;->stop(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->live:Ljava/util/concurrent/ConcurrentHashMap$KeySetView;

    .line 37
    .line 38
    invoke-virtual {p2, p1}, Ljava/util/concurrent/ConcurrentHashMap$KeySetView;->add(Ljava/lang/Object;)Z

    .line 39
    .line 40
    .line 41
    const-string p2, "method"

    .line 42
    .line 43
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p2

    .line 47
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    invoke-virtual {p2}, Ljava/lang/String;->length()I

    .line 51
    .line 52
    .line 53
    move-result v1

    .line 54
    const/4 v2, 0x0

    .line 55
    if-gtz v1, :cond_0

    .line 56
    .line 57
    move-object p2, v2

    .line 58
    :cond_0
    if-nez p2, :cond_1

    .line 59
    .line 60
    const-string p2, "GET"

    .line 61
    .line 62
    :cond_1
    move-object v5, p2

    .line 63
    const-string p2, "body"

    .line 64
    .line 65
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->has(Ljava/lang/String;)Z

    .line 66
    .line 67
    .line 68
    move-result v1

    .line 69
    if-eqz v1, :cond_2

    .line 70
    .line 71
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->isNull(Ljava/lang/String;)Z

    .line 72
    .line 73
    .line 74
    move-result v1

    .line 75
    if-nez v1, :cond_2

    .line 76
    .line 77
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->optString(Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v2

    .line 81
    :cond_2
    move-object v6, v2

    .line 82
    const-string p2, "headers"

    .line 83
    .line 84
    invoke-virtual {v0, p2}, Lorg/json/JSONObject;->optJSONObject(Ljava/lang/String;)Lorg/json/JSONObject;

    .line 85
    .line 86
    .line 87
    move-result-object p2

    .line 88
    invoke-direct {p0, p2}, Lcom/dsh/mobile/StreamModule;->jsonObjectToMap(Lorg/json/JSONObject;)Ljava/util/Map;

    .line 89
    .line 90
    .line 91
    move-result-object v7

    .line 92
    const-string p2, "plaintext"

    .line 93
    .line 94
    const/4 v1, 0x0

    .line 95
    invoke-virtual {v0, p2, v1}, Lorg/json/JSONObject;->optBoolean(Ljava/lang/String;Z)Z

    .line 96
    .line 97
    .line 98
    move-result p2

    .line 99
    if-nez p2, :cond_3

    .line 100
    .line 101
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->armDecoder(Ljava/lang/String;Lorg/json/JSONObject;)Z

    .line 102
    .line 103
    .line 104
    move-result p2

    .line 105
    if-eqz p2, :cond_4

    .line 106
    .line 107
    :cond_3
    iget-object p2, p0, Lcom/dsh/mobile/StreamModule;->worker:Ljava/util/concurrent/ExecutorService;

    .line 108
    .line 109
    new-instance v1, Lx00;

    .line 110
    .line 111
    const/4 v8, 0x7

    .line 112
    move-object v2, p0

    .line 113
    move-object v3, p1

    .line 114
    invoke-direct/range {v1 .. v8}, Lx00;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 115
    .line 116
    .line 117
    invoke-interface {p2, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 118
    .line 119
    .line 120
    :catch_0
    :cond_4
    return-void
.end method

.method public final stop(Ljava/lang/String;)V
    .locals 1
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-direct {p0, p1, v0}, Lcom/dsh/mobile/StreamModule;->stopTransport(Ljava/lang/String;Z)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
