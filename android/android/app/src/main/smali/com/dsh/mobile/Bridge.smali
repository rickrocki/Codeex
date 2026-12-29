.class final Lcom/dsh/mobile/Bridge;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private volatile backoffMs:J

.field private final brokerUrl:Ljava/lang/String;

.field private final client:Loy1;

.field private final clientId:Ljava/lang/String;

.field private volatile handshakeDone:Z

.field private final handshakeLatch:Ljava/util/concurrent/CountDownLatch;

.field private volatile handshakeOk:Z

.field private final inbox:Ljava/io/ByteArrayOutputStream;

.field private final instanceId:Ljava/lang/String;

.field private missedPings:I

.field private final packetId:Ljava/util/concurrent/atomic/AtomicInteger;

.field private volatile pongSeen:Z

.field private volatile port:I

.field private final queuedPublishes:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "[B>;"
        }
    .end annotation
.end field

.field private final recentNotices:Ljava/util/LinkedHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/LinkedHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final reqTopic:Ljava/lang/String;

.field private final scheduler:Ljava/util/concurrent/ScheduledExecutorService;

.field private serverSocket:Ljava/net/ServerSocket;

.field private final stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private volatile ws:Ld93;


# direct methods
.method public constructor <init>(Ljava/lang/String;Ljava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->brokerUrl:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/Bridge;->instanceId:Ljava/lang/String;

    .line 13
    .line 14
    const-string p1, "dsh/"

    .line 15
    .line 16
    const-string v0, "/mqtt/req"

    .line 17
    .line 18
    invoke-static {p1, p2, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->reqTopic:Ljava/lang/String;

    .line 23
    .line 24
    invoke-static {}, Ljava/util/UUID;->randomUUID()Ljava/util/UUID;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-virtual {p1}, Ljava/util/UUID;->toString()Ljava/lang/String;

    .line 29
    .line 30
    .line 31
    move-result-object p1

    .line 32
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 33
    .line 34
    .line 35
    const/16 p2, 0x12

    .line 36
    .line 37
    invoke-static {p2, p1}, Lrq2;->Q(ILjava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p1

    .line 41
    const-string p2, "dsh-"

    .line 42
    .line 43
    invoke-virtual {p2, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object p1

    .line 47
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->clientId:Ljava/lang/String;

    .line 48
    .line 49
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 50
    .line 51
    const/4 p2, 0x0

    .line 52
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 53
    .line 54
    .line 55
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 56
    .line 57
    new-instance p1, Ljava/util/concurrent/CountDownLatch;

    .line 58
    .line 59
    const/4 p2, 0x1

    .line 60
    invoke-direct {p1, p2}, Ljava/util/concurrent/CountDownLatch;-><init>(I)V

    .line 61
    .line 62
    .line 63
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->handshakeLatch:Ljava/util/concurrent/CountDownLatch;

    .line 64
    .line 65
    iput-boolean p2, p0, Lcom/dsh/mobile/Bridge;->pongSeen:Z

    .line 66
    .line 67
    const-wide/16 v0, 0x3e8

    .line 68
    .line 69
    iput-wide v0, p0, Lcom/dsh/mobile/Bridge;->backoffMs:J

    .line 70
    .line 71
    new-instance p1, Ljava/io/ByteArrayOutputStream;

    .line 72
    .line 73
    invoke-direct {p1}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 74
    .line 75
    .line 76
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 77
    .line 78
    new-instance p1, Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 81
    .line 82
    .line 83
    invoke-static {p1}, Ljava/util/Collections;->synchronizedList(Ljava/util/List;)Ljava/util/List;

    .line 84
    .line 85
    .line 86
    move-result-object p1

    .line 87
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 88
    .line 89
    new-instance p1, Ljava/util/concurrent/atomic/AtomicInteger;

    .line 90
    .line 91
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicInteger;-><init>(I)V

    .line 92
    .line 93
    .line 94
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->packetId:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 95
    .line 96
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 97
    .line 98
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 99
    .line 100
    .line 101
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 102
    .line 103
    new-instance p1, Lny1;

    .line 104
    .line 105
    invoke-direct {p1}, Lny1;-><init>()V

    .line 106
    .line 107
    .line 108
    const-wide/16 v0, 0x2710

    .line 109
    .line 110
    sget-object p2, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 111
    .line 112
    invoke-virtual {p1, v0, v1, p2}, Lny1;->b(JLjava/util/concurrent/TimeUnit;)V

    .line 113
    .line 114
    .line 115
    const-wide/16 v0, 0x0

    .line 116
    .line 117
    invoke-virtual {p1, v0, v1, p2}, Lny1;->c(JLjava/util/concurrent/TimeUnit;)V

    .line 118
    .line 119
    .line 120
    new-instance p2, Loy1;

    .line 121
    .line 122
    invoke-direct {p2, p1}, Loy1;-><init>(Lny1;)V

    .line 123
    .line 124
    .line 125
    iput-object p2, p0, Lcom/dsh/mobile/Bridge;->client:Loy1;

    .line 126
    .line 127
    new-instance p1, Lcom/dsh/mobile/c;

    .line 128
    .line 129
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 130
    .line 131
    .line 132
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ScheduledExecutorService;

    .line 133
    .line 134
    .line 135
    move-result-object p1

    .line 136
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 137
    .line 138
    .line 139
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 140
    .line 141
    return-void
.end method

.method public static synthetic a(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/Bridge;->scheduler$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final acceptLoop(Ljava/net/ServerSocket;)V
    .locals 4

    .line 1
    :goto_0
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_1

    .line 8
    .line 9
    :try_start_0
    invoke-virtual {p1}, Ljava/net/ServerSocket;->accept()Ljava/net/Socket;

    .line 10
    .line 11
    .line 12
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 14
    .line 15
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    :try_start_1
    invoke-virtual {v0}, Ljava/net/Socket;->close()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 22
    .line 23
    .line 24
    goto :goto_1

    .line 25
    :cond_0
    new-instance v1, Ljava/lang/Thread;

    .line 26
    .line 27
    new-instance v2, Lcom/dsh/mobile/a;

    .line 28
    .line 29
    const/4 v3, 0x0

    .line 30
    invoke-direct {v2, p0, v0, v3}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    const-string v0, "dsh-mqtt-http"

    .line 34
    .line 35
    invoke-direct {v1, v2, v0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const/4 v0, 0x1

    .line 39
    invoke-virtual {v1, v0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v1}, Ljava/lang/Thread;->start()V

    .line 43
    .line 44
    .line 45
    goto :goto_0

    .line 46
    :catch_0
    move-exception v0

    .line 47
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 48
    .line 49
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 50
    .line 51
    .line 52
    move-result v1

    .line 53
    if-nez v1, :cond_1

    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    new-instance v1, Ljava/lang/StringBuilder;

    .line 60
    .line 61
    const-string v2, "accept failed: "

    .line 62
    .line 63
    invoke-direct {v1, v2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 67
    .line 68
    .line 69
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 70
    .line 71
    .line 72
    move-result-object v0

    .line 73
    const-string v1, "DSH-MQTT"

    .line 74
    .line 75
    invoke-static {v1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 76
    .line 77
    .line 78
    goto :goto_0

    .line 79
    :catch_1
    :cond_1
    :goto_1
    return-void
.end method

.method private static final acceptLoop$lambda$0(Lcom/dsh/mobile/Bridge;Ljava/net/Socket;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->handleClient(Ljava/net/Socket;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public static final synthetic access$feed(Lcom/dsh/mobile/Bridge;[B)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->feed([B)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getClientId$p(Lcom/dsh/mobile/Bridge;)Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->clientId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getStopped$p(Lcom/dsh/mobile/Bridge;)Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getWs$p(Lcom/dsh/mobile/Bridge;)Ld93;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$gone(Lcom/dsh/mobile/Bridge;Ld93;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->gone(Ld93;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$sendMqtt(Lcom/dsh/mobile/Bridge;[B)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->sendMqtt([B)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setBackoffMs$p(Lcom/dsh/mobile/Bridge;J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/Bridge;->backoffMs:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setMissedPings$p(Lcom/dsh/mobile/Bridge;I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/Bridge;->missedPings:I

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setPongSeen$p(Lcom/dsh/mobile/Bridge;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/Bridge;->pongSeen:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setWs$p(Lcom/dsh/mobile/Bridge;Ld93;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 2
    .line 3
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/Bridge;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/Bridge;->startBlocking$lambda$2(Lcom/dsh/mobile/Bridge;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/Bridge;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/Bridge;->gone$lambda$1(Lcom/dsh/mobile/Bridge;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final completeHandshake(Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/Bridge;->handshakeDone:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/dsh/mobile/Bridge;->handshakeDone:Z

    .line 8
    .line 9
    iput-boolean p1, p0, Lcom/dsh/mobile/Bridge;->handshakeOk:Z

    .line 10
    .line 11
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->handshakeLatch:Ljava/util/concurrent/CountDownLatch;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/util/concurrent/CountDownLatch;->countDown()V

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private final connect()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    new-instance v0, Led2;

    .line 14
    .line 15
    invoke-direct {v0}, Led2;-><init>()V

    .line 16
    .line 17
    .line 18
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->brokerUrl:Ljava/lang/String;

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Led2;->g(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    const-string v1, "Sec-WebSocket-Protocol"

    .line 24
    .line 25
    const-string v2, "mqtt"

    .line 26
    .line 27
    invoke-virtual {v0, v1, v2}, Led2;->d(Ljava/lang/String;Ljava/lang/String;)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {v0}, Led2;->b()Lgd2;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->client:Loy1;

    .line 35
    .line 36
    new-instance v2, Lcom/dsh/mobile/Bridge$connect$1;

    .line 37
    .line 38
    invoke-direct {v2, p0}, Lcom/dsh/mobile/Bridge$connect$1;-><init>(Lcom/dsh/mobile/Bridge;)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {v1, v0, v2}, Loy1;->b(Lgd2;Lf93;)Ltb2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    return-void

    .line 45
    :catchall_0
    move-exception v0

    .line 46
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v0

    .line 50
    const-string v1, "newWebSocket failed: "

    .line 51
    .line 52
    const-string v2, "DSH-MQTT"

    .line 53
    .line 54
    invoke-static {v1, v0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 55
    .line 56
    .line 57
    const/4 v0, 0x0

    .line 58
    invoke-direct {p0, v0}, Lcom/dsh/mobile/Bridge;->gone(Ld93;)V

    .line 59
    .line 60
    .line 61
    :cond_0
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/Bridge;Ljava/net/ServerSocket;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->startBlocking$lambda$0(Lcom/dsh/mobile/Bridge;Ljava/net/ServerSocket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final dispatch(I[B)V
    .locals 1

    .line 1
    shr-int/lit8 p1, p1, 0x4

    .line 2
    .line 3
    const/4 v0, 0x2

    .line 4
    if-eq p1, v0, :cond_1

    .line 5
    .line 6
    const/16 p2, 0xd

    .line 7
    .line 8
    if-eq p1, p2, :cond_0

    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    const/4 p1, 0x1

    .line 12
    iput-boolean p1, p0, Lcom/dsh/mobile/Bridge;->pongSeen:Z

    .line 13
    .line 14
    return-void

    .line 15
    :cond_1
    invoke-direct {p0, p2}, Lcom/dsh/mobile/Bridge;->handleConnack([B)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/Bridge;Ljava/net/Socket;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->acceptLoop$lambda$0(Lcom/dsh/mobile/Bridge;Ljava/net/Socket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final feed([B)V
    .locals 11

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 7
    .line 8
    monitor-enter v1

    .line 9
    :try_start_0
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 10
    .line 11
    invoke-virtual {v2, p1}, Ljava/io/OutputStream;->write([B)V

    .line 12
    .line 13
    .line 14
    iget-object p1, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    const/4 v2, 0x0

    .line 21
    move v3, v2

    .line 22
    :goto_0
    array-length v4, p1

    .line 23
    sub-int/2addr v4, v3

    .line 24
    const/4 v5, 0x2

    .line 25
    if-lt v4, v5, :cond_2

    .line 26
    .line 27
    aget-byte v4, p1, v3

    .line 28
    .line 29
    and-int/lit16 v4, v4, 0xff

    .line 30
    .line 31
    add-int/lit8 v5, v3, 0x1

    .line 32
    .line 33
    const/4 v6, 0x1

    .line 34
    move v7, v2

    .line 35
    move v8, v6

    .line 36
    :goto_1
    array-length v9, p1

    .line 37
    if-ge v5, v9, :cond_0

    .line 38
    .line 39
    sub-int v9, v5, v3

    .line 40
    .line 41
    const/4 v10, 0x4

    .line 42
    if-gt v9, v10, :cond_0

    .line 43
    .line 44
    aget-byte v9, p1, v5

    .line 45
    .line 46
    and-int/lit8 v10, v9, 0x7f

    .line 47
    .line 48
    mul-int/2addr v10, v8

    .line 49
    add-int/2addr v7, v10

    .line 50
    add-int/lit8 v5, v5, 0x1

    .line 51
    .line 52
    and-int/lit16 v9, v9, 0x80

    .line 53
    .line 54
    if-eqz v9, :cond_1

    .line 55
    .line 56
    shl-int/lit8 v8, v8, 0x7

    .line 57
    .line 58
    goto :goto_1

    .line 59
    :cond_0
    move v6, v2

    .line 60
    :cond_1
    if-eqz v6, :cond_2

    .line 61
    .line 62
    sub-int v6, v5, v3

    .line 63
    .line 64
    add-int/2addr v6, v7

    .line 65
    array-length v7, p1

    .line 66
    sub-int/2addr v7, v3

    .line 67
    if-lt v7, v6, :cond_2

    .line 68
    .line 69
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 70
    .line 71
    .line 72
    move-result-object v4

    .line 73
    add-int/2addr v3, v6

    .line 74
    invoke-static {p1, v5, v3}, Lbb;->m([BII)[B

    .line 75
    .line 76
    .line 77
    move-result-object v5

    .line 78
    new-instance v6, Li12;

    .line 79
    .line 80
    invoke-direct {v6, v4, v5}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 81
    .line 82
    .line 83
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 84
    .line 85
    .line 86
    goto :goto_0

    .line 87
    :cond_2
    if-lez v3, :cond_3

    .line 88
    .line 89
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 90
    .line 91
    invoke-virtual {v2}, Ljava/io/ByteArrayOutputStream;->reset()V

    .line 92
    .line 93
    .line 94
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 95
    .line 96
    array-length v4, p1

    .line 97
    sub-int/2addr v4, v3

    .line 98
    invoke-virtual {v2, p1, v3, v4}, Ljava/io/ByteArrayOutputStream;->write([BII)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 99
    .line 100
    .line 101
    :cond_3
    monitor-exit v1

    .line 102
    invoke-virtual {v0}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 103
    .line 104
    .line 105
    move-result-object p1

    .line 106
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    :goto_2
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 110
    .line 111
    .line 112
    move-result v0

    .line 113
    if-eqz v0, :cond_4

    .line 114
    .line 115
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 116
    .line 117
    .line 118
    move-result-object v0

    .line 119
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 120
    .line 121
    .line 122
    check-cast v0, Li12;

    .line 123
    .line 124
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 125
    .line 126
    check-cast v1, Ljava/lang/Number;

    .line 127
    .line 128
    invoke-virtual {v1}, Ljava/lang/Number;->intValue()I

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 133
    .line 134
    check-cast v0, [B

    .line 135
    .line 136
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 137
    .line 138
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 139
    .line 140
    .line 141
    move-result v2

    .line 142
    if-nez v2, :cond_4

    .line 143
    .line 144
    invoke-direct {p0, v1, v0}, Lcom/dsh/mobile/Bridge;->dispatch(I[B)V

    .line 145
    .line 146
    .line 147
    goto :goto_2

    .line 148
    :cond_4
    return-void

    .line 149
    :catchall_0
    move-exception p0

    .line 150
    monitor-exit v1

    .line 151
    throw p0
.end method

.method private final flushQueuedPublishes()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 8
    .line 9
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 17
    .line 18
    invoke-interface {v2}, Ljava/util/List;->clear()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 19
    .line 20
    .line 21
    monitor-exit v0

    .line 22
    invoke-interface {v1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object v0

    .line 26
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, [B

    .line 37
    .line 38
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    invoke-direct {p0, v1}, Lcom/dsh/mobile/Bridge;->sendMqtt([B)V

    .line 42
    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    return-void

    .line 46
    :catchall_0
    move-exception p0

    .line 47
    monitor-exit v0

    .line 48
    throw p0
.end method

.method private final freshNotice(Lcom/dsh/mobile/Notice;)Z
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 5
    .line 6
    .line 7
    move-result-wide v1

    .line 8
    iget-object v3, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    invoke-virtual {v3}, Ljava/util/LinkedHashMap;->entrySet()Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object v3

    .line 14
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object v3

    .line 18
    :cond_0
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v4

    .line 22
    if-eqz v4, :cond_1

    .line 23
    .line 24
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v4

    .line 28
    check-cast v4, Ljava/util/Map$Entry;

    .line 29
    .line 30
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 35
    .line 36
    .line 37
    check-cast v4, Ljava/lang/Number;

    .line 38
    .line 39
    invoke-virtual {v4}, Ljava/lang/Number;->longValue()J

    .line 40
    .line 41
    .line 42
    move-result-wide v4

    .line 43
    sub-long v4, v1, v4

    .line 44
    .line 45
    const-wide/32 v6, 0x1d4c0

    .line 46
    .line 47
    .line 48
    cmp-long v4, v4, v6

    .line 49
    .line 50
    if-lez v4, :cond_0

    .line 51
    .line 52
    invoke-interface {v3}, Ljava/util/Iterator;->remove()V

    .line 53
    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_1
    iget-object v3, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 57
    .line 58
    invoke-virtual {p1}, Lcom/dsh/mobile/Notice;->getKey()Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object v4

    .line 62
    invoke-virtual {v3, v4}, Ljava/util/AbstractMap;->containsKey(Ljava/lang/Object;)Z

    .line 63
    .line 64
    .line 65
    move-result v3

    .line 66
    if-eqz v3, :cond_2

    .line 67
    .line 68
    const/4 p0, 0x0

    .line 69
    goto :goto_2

    .line 70
    :cond_2
    iget-object v3, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 71
    .line 72
    invoke-virtual {p1}, Lcom/dsh/mobile/Notice;->getKey()Ljava/lang/String;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    invoke-interface {v3, p1, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 81
    .line 82
    .line 83
    :goto_1
    iget-object p1, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 84
    .line 85
    invoke-virtual {p1}, Ljava/util/AbstractMap;->size()I

    .line 86
    .line 87
    .line 88
    move-result p1

    .line 89
    const/16 v1, 0x200

    .line 90
    .line 91
    if-le p1, v1, :cond_3

    .line 92
    .line 93
    iget-object p1, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 94
    .line 95
    invoke-virtual {p1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 96
    .line 97
    .line 98
    move-result-object v1

    .line 99
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 100
    .line 101
    .line 102
    invoke-static {v1}, Lp20;->x(Ljava/util/Collection;)Ljava/lang/Object;

    .line 103
    .line 104
    .line 105
    move-result-object v1

    .line 106
    invoke-virtual {p1, v1}, Ljava/util/AbstractMap;->remove(Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 107
    .line 108
    .line 109
    goto :goto_1

    .line 110
    :cond_3
    const/4 p0, 0x1

    .line 111
    :goto_2
    monitor-exit v0

    .line 112
    return p0

    .line 113
    :catchall_0
    move-exception p0

    .line 114
    monitor-exit v0

    .line 115
    throw p0
.end method

.method private final gone(Ld93;)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_2

    .line 8
    .line 9
    if-eqz p1, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 12
    .line 13
    if-ne p1, v0, :cond_2

    .line 14
    .line 15
    :cond_0
    const/4 p1, 0x0

    .line 16
    iput-object p1, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 17
    .line 18
    iget-object p1, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 19
    .line 20
    monitor-enter p1

    .line 21
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->inbox:Ljava/io/ByteArrayOutputStream;

    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->reset()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 24
    .line 25
    .line 26
    monitor-exit p1

    .line 27
    const/4 p1, 0x0

    .line 28
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->completeHandshake(Z)V

    .line 29
    .line 30
    .line 31
    iget-wide v0, p0, Lcom/dsh/mobile/Bridge;->backoffMs:J

    .line 32
    .line 33
    iget-wide v2, p0, Lcom/dsh/mobile/Bridge;->backoffMs:J

    .line 34
    .line 35
    const/4 p1, 0x1

    .line 36
    shl-long/2addr v2, p1

    .line 37
    const-wide/16 v4, 0x7530

    .line 38
    .line 39
    cmp-long v6, v2, v4

    .line 40
    .line 41
    if-lez v6, :cond_1

    .line 42
    .line 43
    move-wide v2, v4

    .line 44
    :cond_1
    iput-wide v2, p0, Lcom/dsh/mobile/Bridge;->backoffMs:J

    .line 45
    .line 46
    :try_start_1
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 47
    .line 48
    new-instance v3, Lcom/dsh/mobile/b;

    .line 49
    .line 50
    invoke-direct {v3, p0, p1}, Lcom/dsh/mobile/b;-><init>(Lcom/dsh/mobile/Bridge;B)V

    .line 51
    .line 52
    .line 53
    sget-object p0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 54
    .line 55
    invoke-interface {v2, v3, v0, v1, p0}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 56
    .line 57
    .line 58
    :catch_0
    :cond_2
    return-void

    .line 59
    :catchall_0
    move-exception p0

    .line 60
    monitor-exit p1

    .line 61
    throw p0
.end method

.method private static final gone$lambda$1(Lcom/dsh/mobile/Bridge;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/Bridge;->connect()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handleClient(Ljava/net/Socket;)V
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    :try_start_0
    invoke-virtual {p1, v0}, Ljava/net/Socket;->setTcpNoDelay(Z)V

    .line 3
    .line 4
    .line 5
    const/16 v0, 0x7530

    .line 6
    .line 7
    invoke-virtual {p1, v0}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {p1}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-static {v0}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$readHead(Ljava/io/InputStream;)Lcom/dsh/mobile/HttpRequest;

    .line 22
    .line 23
    .line 24
    move-result-object v2

    .line 25
    const/16 v3, 0x190

    .line 26
    .line 27
    if-nez v2, :cond_0

    .line 28
    .line 29
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 30
    .line 31
    .line 32
    invoke-static {v1, v3}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendError(Ljava/io/OutputStream;I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 33
    .line 34
    .line 35
    :try_start_1
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 36
    .line 37
    .line 38
    :catch_0
    return-void

    .line 39
    :cond_0
    :try_start_2
    const-string v4, "Content-Length"

    .line 40
    .line 41
    invoke-static {v2, v4}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$headerIgnoreCase(Lcom/dsh/mobile/HttpRequest;Ljava/lang/String;)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v2

    .line 45
    const/4 v4, 0x0

    .line 46
    if-eqz v2, :cond_1

    .line 47
    .line 48
    invoke-static {v2}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    if-eqz v2, :cond_1

    .line 53
    .line 54
    invoke-virtual {v2}, Ljava/lang/Integer;->intValue()I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    goto :goto_0

    .line 59
    :cond_1
    move v2, v4

    .line 60
    :goto_0
    if-ltz v2, :cond_6

    .line 61
    .line 62
    const/16 v5, 0x1000

    .line 63
    .line 64
    if-gt v2, v5, :cond_6

    .line 65
    .line 66
    new-array v5, v2, [B

    .line 67
    .line 68
    :goto_1
    if-ge v4, v2, :cond_3

    .line 69
    .line 70
    sub-int v6, v2, v4

    .line 71
    .line 72
    invoke-virtual {v0, v5, v4, v6}, Ljava/io/InputStream;->read([BII)I

    .line 73
    .line 74
    .line 75
    move-result v6

    .line 76
    if-ltz v6, :cond_2

    .line 77
    .line 78
    add-int/2addr v4, v6

    .line 79
    goto :goto_1

    .line 80
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    invoke-static {v1, v3}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendError(Ljava/io/OutputStream;I)V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 84
    .line 85
    .line 86
    :try_start_3
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_3
    .catch Ljava/lang/Exception; {:try_start_3 .. :try_end_3} :catch_1

    .line 87
    .line 88
    .line 89
    :catch_1
    return-void

    .line 90
    :cond_3
    :try_start_4
    invoke-direct {p0, v5}, Lcom/dsh/mobile/Bridge;->noticeOf([B)Lcom/dsh/mobile/Notice;

    .line 91
    .line 92
    .line 93
    move-result-object v0

    .line 94
    if-nez v0, :cond_4

    .line 95
    .line 96
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 97
    .line 98
    .line 99
    invoke-static {v1, v3}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendError(Ljava/io/OutputStream;I)V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 100
    .line 101
    .line 102
    :try_start_5
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_2

    .line 103
    .line 104
    .line 105
    :catch_2
    return-void

    .line 106
    :cond_4
    :try_start_6
    invoke-direct {p0, v0}, Lcom/dsh/mobile/Bridge;->freshNotice(Lcom/dsh/mobile/Notice;)Z

    .line 107
    .line 108
    .line 109
    move-result v0

    .line 110
    if-nez v0, :cond_5

    .line 111
    .line 112
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 113
    .line 114
    .line 115
    invoke-static {v1}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendOk(Ljava/io/OutputStream;)V
    :try_end_6
    .catchall {:try_start_6 .. :try_end_6} :catchall_0

    .line 116
    .line 117
    .line 118
    :try_start_7
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_3

    .line 119
    .line 120
    .line 121
    :catch_3
    return-void

    .line 122
    :cond_5
    :try_start_8
    invoke-direct {p0, v5}, Lcom/dsh/mobile/Bridge;->publish([B)V

    .line 123
    .line 124
    .line 125
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 126
    .line 127
    .line 128
    invoke-static {v1}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendOk(Ljava/io/OutputStream;)V

    .line 129
    .line 130
    .line 131
    goto :goto_2

    .line 132
    :cond_6
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 133
    .line 134
    .line 135
    const/16 p0, 0x19d

    .line 136
    .line 137
    invoke-static {v1, p0}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$sendError(Ljava/io/OutputStream;I)V
    :try_end_8
    .catchall {:try_start_8 .. :try_end_8} :catchall_0

    .line 138
    .line 139
    .line 140
    :try_start_9
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_9
    .catch Ljava/lang/Exception; {:try_start_9 .. :try_end_9} :catch_4

    .line 141
    .line 142
    .line 143
    :catch_4
    return-void

    .line 144
    :catchall_0
    move-exception p0

    .line 145
    :try_start_a
    const-string v0, "DSH-MQTT"

    .line 146
    .line 147
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 148
    .line 149
    .line 150
    move-result-object p0

    .line 151
    new-instance v1, Ljava/lang/StringBuilder;

    .line 152
    .line 153
    invoke-direct {v1}, Ljava/lang/StringBuilder;-><init>()V

    .line 154
    .line 155
    .line 156
    const-string v2, "http client failed: "

    .line 157
    .line 158
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    invoke-virtual {v1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 162
    .line 163
    .line 164
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object p0

    .line 168
    invoke-static {v0, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_a
    .catchall {:try_start_a .. :try_end_a} :catchall_1

    .line 169
    .line 170
    .line 171
    :goto_2
    :try_start_b
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_b
    .catch Ljava/lang/Exception; {:try_start_b .. :try_end_b} :catch_5

    .line 172
    .line 173
    .line 174
    :catch_5
    return-void

    .line 175
    :catchall_1
    move-exception p0

    .line 176
    :try_start_c
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_c
    .catch Ljava/lang/Exception; {:try_start_c .. :try_end_c} :catch_6

    .line 177
    .line 178
    .line 179
    :catch_6
    throw p0
.end method

.method private final handleConnack([B)V
    .locals 3

    .line 1
    array-length v0, p1

    .line 2
    const/4 v1, 0x2

    .line 3
    const/4 v2, 0x1

    .line 4
    if-lt v0, v1, :cond_0

    .line 5
    .line 6
    aget-byte p1, p1, v2

    .line 7
    .line 8
    and-int/lit16 p1, p1, 0xff

    .line 9
    .line 10
    goto :goto_0

    .line 11
    :cond_0
    move p1, v2

    .line 12
    :goto_0
    if-eqz p1, :cond_2

    .line 13
    .line 14
    new-instance v0, Ljava/lang/StringBuilder;

    .line 15
    .line 16
    const-string v1, "CONNACK refused: "

    .line 17
    .line 18
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    const-string v0, "DSH-MQTT"

    .line 29
    .line 30
    invoke-static {v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 31
    .line 32
    .line 33
    const/4 p1, 0x0

    .line 34
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->completeHandshake(Z)V

    .line 35
    .line 36
    .line 37
    :try_start_0
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 38
    .line 39
    if-eqz p0, :cond_1

    .line 40
    .line 41
    const-string p1, "connack refused"

    .line 42
    .line 43
    check-cast p0, Ltb2;

    .line 44
    .line 45
    const/16 v0, 0x3e8

    .line 46
    .line 47
    invoke-virtual {p0, v0, p1}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 48
    .line 49
    .line 50
    :catch_0
    :cond_1
    return-void

    .line 51
    :cond_2
    invoke-direct {p0, v2}, Lcom/dsh/mobile/Bridge;->completeHandshake(Z)V

    .line 52
    .line 53
    .line 54
    invoke-direct {p0}, Lcom/dsh/mobile/Bridge;->flushQueuedPublishes()V

    .line 55
    .line 56
    .line 57
    return-void
.end method

.method private final nextPacketId()I
    .locals 3

    .line 1
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->packetId:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicInteger;->get()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const v1, 0xffff

    .line 8
    .line 9
    .line 10
    if-lt v0, v1, :cond_1

    .line 11
    .line 12
    const/4 v1, 0x1

    .line 13
    goto :goto_0

    .line 14
    :cond_1
    add-int/lit8 v1, v0, 0x1

    .line 15
    .line 16
    :goto_0
    iget-object v2, p0, Lcom/dsh/mobile/Bridge;->packetId:Ljava/util/concurrent/atomic/AtomicInteger;

    .line 17
    .line 18
    invoke-virtual {v2, v0, v1}, Ljava/util/concurrent/atomic/AtomicInteger;->compareAndSet(II)Z

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    if-eqz v1, :cond_0

    .line 23
    .line 24
    return v0
.end method

.method private final noticeOf([B)Lcom/dsh/mobile/Notice;
    .locals 8

    .line 1
    array-length p0, p1

    .line 2
    const/4 v0, 0x0

    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    array-length p0, p1

    .line 6
    const/16 v1, 0x1000

    .line 7
    .line 8
    if-le p0, v1, :cond_1

    .line 9
    .line 10
    :cond_0
    return-object v0

    .line 11
    :cond_1
    :try_start_0
    new-instance p0, Lorg/json/JSONObject;

    .line 12
    .line 13
    new-instance v1, Ljava/lang/String;

    .line 14
    .line 15
    sget-object v2, Lr00;->a:Ljava/nio/charset/Charset;

    .line 16
    .line 17
    invoke-direct {v1, p1, v2}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {p0, v1}, Lorg/json/JSONObject;-><init>(Ljava/lang/String;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 21
    .line 22
    .line 23
    invoke-virtual {p0}, Lorg/json/JSONObject;->length()I

    .line 24
    .line 25
    .line 26
    move-result p1

    .line 27
    const/4 v1, 0x4

    .line 28
    if-le p1, v1, :cond_2

    .line 29
    .line 30
    return-object v0

    .line 31
    :cond_2
    invoke-virtual {p0}, Lorg/json/JSONObject;->keys()Ljava/util/Iterator;

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    :cond_3
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    const-string v2, "cursor"

    .line 40
    .line 41
    const-string v3, "seq"

    .line 42
    .line 43
    const-string v4, "sessionId"

    .line 44
    .line 45
    const-string v5, "v"

    .line 46
    .line 47
    if-eqz v1, :cond_4

    .line 48
    .line 49
    filled-new-array {v5, v4, v3, v2}, [Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    invoke-static {v1}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    invoke-interface {v1, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-nez v1, :cond_3

    .line 66
    .line 67
    return-object v0

    .line 68
    :cond_4
    invoke-virtual {p0, v5}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 69
    .line 70
    .line 71
    move-result-object p1

    .line 72
    instance-of v1, p1, Ljava/lang/Integer;

    .line 73
    .line 74
    if-eqz v1, :cond_5

    .line 75
    .line 76
    check-cast p1, Ljava/lang/Integer;

    .line 77
    .line 78
    goto :goto_0

    .line 79
    :cond_5
    move-object p1, v0

    .line 80
    :goto_0
    if-eqz p1, :cond_6

    .line 81
    .line 82
    invoke-virtual {p1}, Ljava/lang/Integer;->intValue()I

    .line 83
    .line 84
    .line 85
    move-result p1

    .line 86
    const/4 v1, 0x2

    .line 87
    if-eq p1, v1, :cond_7

    .line 88
    .line 89
    :cond_6
    return-object v0

    .line 90
    :cond_7
    invoke-virtual {p0, v4}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 91
    .line 92
    .line 93
    move-result-object p1

    .line 94
    instance-of v1, p1, Ljava/lang/String;

    .line 95
    .line 96
    if-eqz v1, :cond_8

    .line 97
    .line 98
    check-cast p1, Ljava/lang/String;

    .line 99
    .line 100
    goto :goto_1

    .line 101
    :cond_8
    move-object p1, v0

    .line 102
    :goto_1
    if-eqz p1, :cond_9

    .line 103
    .line 104
    invoke-static {p1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 105
    .line 106
    .line 107
    move-result-object p1

    .line 108
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object p1

    .line 112
    goto :goto_2

    .line 113
    :cond_9
    move-object p1, v0

    .line 114
    :goto_2
    const-string v1, ""

    .line 115
    .line 116
    if-nez p1, :cond_a

    .line 117
    .line 118
    move-object p1, v1

    .line 119
    :cond_a
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 120
    .line 121
    .line 122
    move-result v4

    .line 123
    if-nez v4, :cond_b

    .line 124
    .line 125
    return-object v0

    .line 126
    :cond_b
    invoke-virtual {p0, v3}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object v3

    .line 130
    if-eqz v3, :cond_f

    .line 131
    .line 132
    sget-object v4, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 133
    .line 134
    if-eq v3, v4, :cond_f

    .line 135
    .line 136
    instance-of v4, v3, Ljava/lang/Integer;

    .line 137
    .line 138
    if-eqz v4, :cond_d

    .line 139
    .line 140
    check-cast v3, Ljava/lang/Number;

    .line 141
    .line 142
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 143
    .line 144
    .line 145
    move-result v4

    .line 146
    if-ltz v4, :cond_c

    .line 147
    .line 148
    invoke-virtual {v3}, Ljava/lang/Number;->intValue()I

    .line 149
    .line 150
    .line 151
    move-result v3

    .line 152
    int-to-long v3, v3

    .line 153
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 154
    .line 155
    .line 156
    move-result-object v3

    .line 157
    goto :goto_3

    .line 158
    :cond_c
    return-object v0

    .line 159
    :cond_d
    instance-of v4, v3, Ljava/lang/Long;

    .line 160
    .line 161
    if-eqz v4, :cond_e

    .line 162
    .line 163
    check-cast v3, Ljava/lang/Number;

    .line 164
    .line 165
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 166
    .line 167
    .line 168
    move-result-wide v4

    .line 169
    const-wide/16 v6, 0x0

    .line 170
    .line 171
    cmp-long v4, v4, v6

    .line 172
    .line 173
    if-ltz v4, :cond_e

    .line 174
    .line 175
    invoke-virtual {v3}, Ljava/lang/Number;->longValue()J

    .line 176
    .line 177
    .line 178
    move-result-wide v3

    .line 179
    invoke-static {v3, v4}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 180
    .line 181
    .line 182
    move-result-object v3

    .line 183
    goto :goto_3

    .line 184
    :cond_e
    return-object v0

    .line 185
    :cond_f
    move-object v3, v0

    .line 186
    :goto_3
    invoke-virtual {p0, v2}, Lorg/json/JSONObject;->opt(Ljava/lang/String;)Ljava/lang/Object;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    if-eqz p0, :cond_11

    .line 191
    .line 192
    sget-object v2, Lorg/json/JSONObject;->NULL:Ljava/lang/Object;

    .line 193
    .line 194
    if-eq p0, v2, :cond_11

    .line 195
    .line 196
    instance-of v1, p0, Ljava/lang/String;

    .line 197
    .line 198
    if-eqz v1, :cond_10

    .line 199
    .line 200
    move-object v1, p0

    .line 201
    check-cast v1, Ljava/lang/String;

    .line 202
    .line 203
    goto :goto_4

    .line 204
    :cond_10
    return-object v0

    .line 205
    :cond_11
    :goto_4
    invoke-virtual {v1}, Ljava/lang/String;->length()I

    .line 206
    .line 207
    .line 208
    move-result p0

    .line 209
    const/16 v2, 0x100

    .line 210
    .line 211
    if-le p0, v2, :cond_12

    .line 212
    .line 213
    return-object v0

    .line 214
    :cond_12
    if-nez v3, :cond_13

    .line 215
    .line 216
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 217
    .line 218
    .line 219
    move-result p0

    .line 220
    if-nez p0, :cond_13

    .line 221
    .line 222
    return-object v0

    .line 223
    :cond_13
    new-instance p0, Lcom/dsh/mobile/Notice;

    .line 224
    .line 225
    invoke-direct {p0, p1, v3, v1}, Lcom/dsh/mobile/Notice;-><init>(Ljava/lang/String;Ljava/lang/Long;Ljava/lang/String;)V

    .line 226
    .line 227
    .line 228
    return-object p0

    .line 229
    :catchall_0
    move-exception p0

    .line 230
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 231
    .line 232
    .line 233
    move-result-object p0

    .line 234
    new-instance p1, Ljava/lang/StringBuilder;

    .line 235
    .line 236
    const-string v1, "notice json unreadable: "

    .line 237
    .line 238
    invoke-direct {p1, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 239
    .line 240
    .line 241
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 242
    .line 243
    .line 244
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 245
    .line 246
    .line 247
    move-result-object p0

    .line 248
    const-string p1, "DSH-MQTT"

    .line 249
    .line 250
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 251
    .line 252
    .line 253
    return-object v0
.end method

.method private final ping()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 10
    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    iget-boolean v0, p0, Lcom/dsh/mobile/Bridge;->pongSeen:Z

    .line 14
    .line 15
    const/4 v1, 0x2

    .line 16
    const/4 v2, 0x0

    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    iget v0, p0, Lcom/dsh/mobile/Bridge;->missedPings:I

    .line 20
    .line 21
    add-int/lit8 v0, v0, 0x1

    .line 22
    .line 23
    iput v0, p0, Lcom/dsh/mobile/Bridge;->missedPings:I

    .line 24
    .line 25
    if-lt v0, v1, :cond_2

    .line 26
    .line 27
    const-string v0, "DSH-MQTT"

    .line 28
    .line 29
    const-string v1, "MQTT ping timeout, reconnecting"

    .line 30
    .line 31
    invoke-static {v0, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 32
    .line 33
    .line 34
    :try_start_0
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 35
    .line 36
    if-eqz p0, :cond_0

    .line 37
    .line 38
    const-string v0, "ping timeout"

    .line 39
    .line 40
    check-cast p0, Ltb2;

    .line 41
    .line 42
    const/16 v1, 0x3e8

    .line 43
    .line 44
    invoke-virtual {p0, v1, v0}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 45
    .line 46
    .line 47
    :catch_0
    :cond_0
    return-void

    .line 48
    :cond_1
    iput v2, p0, Lcom/dsh/mobile/Bridge;->missedPings:I

    .line 49
    .line 50
    :cond_2
    iput-boolean v2, p0, Lcom/dsh/mobile/Bridge;->pongSeen:Z

    .line 51
    .line 52
    new-array v0, v1, [B

    .line 53
    .line 54
    fill-array-data v0, :array_0

    .line 55
    .line 56
    .line 57
    invoke-direct {p0, v0}, Lcom/dsh/mobile/Bridge;->sendMqtt([B)V

    .line 58
    .line 59
    .line 60
    return-void

    .line 61
    :array_0
    .array-data 1
        -0x40t
        0x0t
    .end array-data
.end method

.method private final publish([B)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->reqTopic:Ljava/lang/String;

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/dsh/mobile/Bridge;->nextPacketId()I

    .line 4
    .line 5
    .line 6
    move-result v1

    .line 7
    invoke-static {v0, p1, v1}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$publishPacket(Ljava/lang/String;[BI)[B

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 12
    .line 13
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    monitor-enter v0

    .line 17
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 18
    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    iget-boolean v1, p0, Lcom/dsh/mobile/Bridge;->handshakeOk:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    if-eqz v1, :cond_0

    .line 24
    .line 25
    monitor-exit v0

    .line 26
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->sendMqtt([B)V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_0
    :try_start_1
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 31
    .line 32
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 33
    .line 34
    .line 35
    monitor-exit v0

    .line 36
    return-void

    .line 37
    :catchall_0
    move-exception p0

    .line 38
    monitor-exit v0

    .line 39
    throw p0
.end method

.method private static final scheduler$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "dsh-mqtt-timer"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    const/4 p0, 0x1

    .line 9
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 10
    .line 11
    .line 12
    return-object v0
.end method

.method private final sendMqtt([B)V
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    :try_start_0
    sget-object v0, Lfm;->Z:Lfm;

    .line 7
    .line 8
    invoke-static {p1}, Lfw1;->m([B)Lfm;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    check-cast p0, Ltb2;

    .line 13
    .line 14
    const/4 v0, 0x2

    .line 15
    invoke-virtual {p0, p1, v0}, Ltb2;->g(Lfm;I)Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    new-instance p1, Ljava/lang/StringBuilder;

    .line 25
    .line 26
    const-string v0, "mqtt send failed: "

    .line 27
    .line 28
    invoke-direct {p1, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p1, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    const-string p1, "DSH-MQTT"

    .line 39
    .line 40
    invoke-static {p1, p0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method private static final startBlocking$lambda$0(Lcom/dsh/mobile/Bridge;Ljava/net/ServerSocket;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/Bridge;->acceptLoop(Ljava/net/ServerSocket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final startBlocking$lambda$2(Lcom/dsh/mobile/Bridge;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/Bridge;->ping()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getPort()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/Bridge;->port:I

    .line 2
    .line 3
    return p0
.end method

.method public final startBlocking()Z
    .locals 12

    .line 1
    const/4 v1, 0x0

    .line 2
    :try_start_0
    new-instance v0, Ljava/net/ServerSocket;

    .line 3
    .line 4
    invoke-direct {v0}, Ljava/net/ServerSocket;-><init>()V

    .line 5
    .line 6
    .line 7
    const/4 v2, 0x1

    .line 8
    invoke-virtual {v0, v2}, Ljava/net/ServerSocket;->setReuseAddress(Z)V

    .line 9
    .line 10
    .line 11
    new-instance v3, Ljava/net/InetSocketAddress;

    .line 12
    .line 13
    const-string v4, "127.0.0.1"

    .line 14
    .line 15
    invoke-static {v4}, Ljava/net/InetAddress;->getByName(Ljava/lang/String;)Ljava/net/InetAddress;

    .line 16
    .line 17
    .line 18
    move-result-object v4

    .line 19
    invoke-direct {v3, v4, v1}, Ljava/net/InetSocketAddress;-><init>(Ljava/net/InetAddress;I)V

    .line 20
    .line 21
    .line 22
    const/16 v4, 0x80

    .line 23
    .line 24
    invoke-virtual {v0, v3, v4}, Ljava/net/ServerSocket;->bind(Ljava/net/SocketAddress;I)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lcom/dsh/mobile/Bridge;->serverSocket:Ljava/net/ServerSocket;

    .line 28
    .line 29
    invoke-virtual {v0}, Ljava/net/ServerSocket;->getLocalPort()I

    .line 30
    .line 31
    .line 32
    move-result v3

    .line 33
    iput v3, p0, Lcom/dsh/mobile/Bridge;->port:I

    .line 34
    .line 35
    new-instance v3, Ljava/lang/Thread;

    .line 36
    .line 37
    new-instance v4, Lcom/dsh/mobile/a;

    .line 38
    .line 39
    const/4 v5, 0x1

    .line 40
    invoke-direct {v4, p0, v0, v5}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 41
    .line 42
    .line 43
    iget v0, p0, Lcom/dsh/mobile/Bridge;->port:I

    .line 44
    .line 45
    const-string v5, "dsh-mqtt-accept-"

    .line 46
    .line 47
    invoke-static {v0, v5}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-direct {v3, v4, v0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v3, v2}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {v3}, Ljava/lang/Thread;->start()V

    .line 58
    .line 59
    .line 60
    :try_start_1
    iget-object v5, p0, Lcom/dsh/mobile/Bridge;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 61
    .line 62
    new-instance v6, Lcom/dsh/mobile/b;

    .line 63
    .line 64
    const/4 v0, 0x0

    .line 65
    invoke-direct {v6, p0, v0}, Lcom/dsh/mobile/b;-><init>(Lcom/dsh/mobile/Bridge;B)V

    .line 66
    .line 67
    .line 68
    sget-object v11, Ljava/util/concurrent/TimeUnit;->SECONDS:Ljava/util/concurrent/TimeUnit;

    .line 69
    .line 70
    const-wide/16 v7, 0x1e

    .line 71
    .line 72
    const-wide/16 v9, 0x1e

    .line 73
    .line 74
    invoke-interface/range {v5 .. v11}, Ljava/util/concurrent/ScheduledExecutorService;->scheduleAtFixedRate(Ljava/lang/Runnable;JJLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 75
    .line 76
    .line 77
    :catch_0
    invoke-direct {p0}, Lcom/dsh/mobile/Bridge;->connect()V

    .line 78
    .line 79
    .line 80
    :try_start_2
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->handshakeLatch:Ljava/util/concurrent/CountDownLatch;

    .line 81
    .line 82
    sget-object v3, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 83
    .line 84
    const-wide/16 v4, 0x2710

    .line 85
    .line 86
    invoke-virtual {v0, v4, v5, v3}, Ljava/util/concurrent/CountDownLatch;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 87
    .line 88
    .line 89
    move-result v0

    .line 90
    if-eqz v0, :cond_0

    .line 91
    .line 92
    iget-boolean p0, p0, Lcom/dsh/mobile/Bridge;->handshakeOk:Z
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_1

    .line 93
    .line 94
    if-eqz p0, :cond_0

    .line 95
    .line 96
    move v1, v2

    .line 97
    :catch_1
    :cond_0
    return v1

    .line 98
    :catchall_0
    move-exception v0

    .line 99
    move-object p0, v0

    .line 100
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object p0

    .line 104
    const-string v0, "bind loopback failed: "

    .line 105
    .line 106
    const-string v2, "DSH-MQTT"

    .line 107
    .line 108
    invoke-static {v0, p0, v2}, Lc70;->u(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    return v1
.end method

.method public final stop()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->stopped:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    const/4 v2, 0x1

    .line 5
    invoke-virtual {v0, v1, v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-eqz v0, :cond_2

    .line 10
    .line 11
    const/4 v0, 0x2

    .line 12
    :try_start_0
    new-array v0, v0, [B

    .line 13
    .line 14
    fill-array-data v0, :array_0

    .line 15
    .line 16
    .line 17
    invoke-direct {p0, v0}, Lcom/dsh/mobile/Bridge;->sendMqtt([B)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    .line 19
    .line 20
    :catch_0
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 21
    .line 22
    const/4 v1, 0x0

    .line 23
    iput-object v1, p0, Lcom/dsh/mobile/Bridge;->ws:Ld93;

    .line 24
    .line 25
    if-eqz v0, :cond_0

    .line 26
    .line 27
    :try_start_1
    const-string v1, "stop"

    .line 28
    .line 29
    check-cast v0, Ltb2;

    .line 30
    .line 31
    const/16 v2, 0x3e8

    .line 32
    .line 33
    invoke-virtual {v0, v2, v1}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 34
    .line 35
    .line 36
    :catch_1
    :cond_0
    :try_start_2
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->serverSocket:Ljava/net/ServerSocket;

    .line 37
    .line 38
    if-eqz v0, :cond_1

    .line 39
    .line 40
    invoke-virtual {v0}, Ljava/net/ServerSocket;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 41
    .line 42
    .line 43
    :catch_2
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 44
    .line 45
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 46
    .line 47
    .line 48
    monitor-enter v0

    .line 49
    :try_start_3
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->queuedPublishes:Ljava/util/List;

    .line 50
    .line 51
    invoke-interface {v1}, Ljava/util/List;->clear()V
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 52
    .line 53
    .line 54
    monitor-exit v0

    .line 55
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 56
    .line 57
    monitor-enter v0

    .line 58
    :try_start_4
    iget-object v1, p0, Lcom/dsh/mobile/Bridge;->recentNotices:Ljava/util/LinkedHashMap;

    .line 59
    .line 60
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->clear()V
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_0

    .line 61
    .line 62
    .line 63
    monitor-exit v0

    .line 64
    :try_start_5
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->scheduler:Ljava/util/concurrent/ScheduledExecutorService;

    .line 65
    .line 66
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdownNow()Ljava/util/List;
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_3

    .line 67
    .line 68
    .line 69
    :catch_3
    :try_start_6
    iget-object v0, p0, Lcom/dsh/mobile/Bridge;->client:Loy1;

    .line 70
    .line 71
    iget-object v0, v0, Loy1;->X:Lh50;

    .line 72
    .line 73
    invoke-virtual {v0}, Lh50;->a()V
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_4

    .line 74
    .line 75
    .line 76
    :catch_4
    :try_start_7
    iget-object p0, p0, Lcom/dsh/mobile/Bridge;->client:Loy1;

    .line 77
    .line 78
    iget-object p0, p0, Loy1;->W:Lfg0;

    .line 79
    .line 80
    invoke-virtual {p0}, Lfg0;->a()Ljava/util/concurrent/ExecutorService;

    .line 81
    .line 82
    .line 83
    move-result-object p0

    .line 84
    invoke-interface {p0}, Ljava/util/concurrent/ExecutorService;->shutdown()V
    :try_end_7
    .catch Ljava/lang/Exception; {:try_start_7 .. :try_end_7} :catch_5

    .line 85
    .line 86
    .line 87
    :catch_5
    :cond_2
    return-void

    .line 88
    :catchall_0
    move-exception p0

    .line 89
    monitor-exit v0

    .line 90
    throw p0

    .line 91
    :catchall_1
    move-exception p0

    .line 92
    monitor-exit v0

    .line 93
    throw p0

    .line 94
    nop

    .line 95
    :array_0
    .array-data 1
        -0x20t
        0x0t
    .end array-data
.end method
