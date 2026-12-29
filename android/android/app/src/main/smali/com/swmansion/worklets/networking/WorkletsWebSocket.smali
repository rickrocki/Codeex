.class public final Lcom/swmansion/worklets/networking/WorkletsWebSocket;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;,
        Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;,
        Lcom/swmansion/worklets/networking/WorkletsWebSocket$WhenMappings;
    }
.end annotation


# static fields
.field public static final BYTE_MASK:I = 0xff
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_ABNORMAL:I = 0x3ee
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_BAD_GATEWAY:I = 0x3f6
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_INVALID_PAYLOAD:I = 0x3ef
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_MESSAGE_TOO_BIG:I = 0x3f1
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_NORMAL:I = 0x3e8
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_NO_STATUS:I = 0x3ed
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final CLOSE_PRIVATE_RANGE:Lof1;

.field public static final CLOSE_PROTOCOL_ERROR:I = 0x3ea
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_TIMEOUT_MS:I = 0xea60
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CLOSE_UNSUPPORTED_DATA:I = 0x3eb
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CONNECT_TIMEOUT_MS:I = 0x7530
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final CONTROL_OPCODE_BIT:I = 0x8
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

.field public static final DEFAULT_PORT:I = 0x50
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final DEFAULT_TLS_PORT:I = 0x1bb
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final FIN_BIT:I = 0x80
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final FORCED_CLOSE_TIMER:Ljava/util/concurrent/ScheduledExecutorService;

.field public static final HTTP_OK:I = 0xc8
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final HTTP_SWITCHING_PROTOCOLS:I = 0x65
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field private static final KNOWN_OPCODES:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field public static final LENGTH_16_BIT:I = 0x7e
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final LENGTH_64_BIT:I = 0x7f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final LENGTH_MASK:I = 0x7f
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MASK_BIT:I = 0x80
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MASK_BYTES:I = 0x4
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_16_BIT_LENGTH:I = 0xffff
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_CONTROL_PAYLOAD:I = 0x7d
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_HANDSHAKE_BYTES:I = 0x10000
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final MAX_MESSAGE_BYTES:I = 0x1000000
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_BINARY:I = 0x2
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_CLOSE:I = 0x8
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_CONTINUATION:I = 0x0
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_MASK:I = 0xf
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_PING:I = 0x9
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_PONG:I = 0xa
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final OPCODE_TEXT:I = 0x1
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final RSV_BITS:I = 0x70
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final STATUS_LINE_PARTS:I = 0x3
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final WEBSOCKET_GUID:Ljava/lang/String; = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field

.field public static final WEBSOCKET_KEY_BYTES:I = 0x10
    .annotation runtime Ljava/lang/Deprecated;
    .end annotation
.end field


# instance fields
.field private closeSent:Z

.field private final cookieHandler:Ljava/net/CookieHandler;

.field private failed:Z

.field private final headers:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Li12;",
            ">;"
        }
    .end annotation
.end field

.field private input:Ljava/io/DataInputStream;

.field private final listener:Lcom/swmansion/worklets/networking/WebSocketListener;

.field private final lock:Ljava/lang/Object;

.field private final onSettled:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private opened:Z

.field private output:Ljava/io/OutputStream;

.field private final pongPending:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private final protocols:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final random:Ljava/security/SecureRandom;

.field private final settled:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private socket:Ljava/net/Socket;

.field private final url:Ljava/lang/String;

.field private final writer:Ljava/util/concurrent/ExecutorService;


# direct methods
.method static constructor <clinit>()V
    .locals 8

    .line 1
    new-instance v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    const/4 v0, 0x1

    .line 15
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    const/4 v3, 0x2

    .line 20
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    const/16 v4, 0x8

    .line 25
    .line 26
    invoke-static {v4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object v4

    .line 30
    const/16 v5, 0x9

    .line 31
    .line 32
    invoke-static {v5}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object v5

    .line 36
    const/16 v7, 0xa

    .line 37
    .line 38
    invoke-static {v7}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object v6

    .line 42
    filled-new-array/range {v1 .. v6}, [Ljava/lang/Integer;

    .line 43
    .line 44
    .line 45
    move-result-object v1

    .line 46
    invoke-static {v1}, Lbb;->F([Ljava/lang/Object;)Ljava/util/Set;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    sput-object v1, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->KNOWN_OPCODES:Ljava/util/Set;

    .line 51
    .line 52
    new-instance v1, Lof1;

    .line 53
    .line 54
    const/16 v2, 0xbb8

    .line 55
    .line 56
    const/16 v3, 0x1387

    .line 57
    .line 58
    invoke-direct {v1, v2, v3, v0}, Lmf1;-><init>(III)V

    .line 59
    .line 60
    .line 61
    sput-object v1, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->CLOSE_PRIVATE_RANGE:Lof1;

    .line 62
    .line 63
    new-instance v0, Ln2;

    .line 64
    .line 65
    invoke-direct {v0, v7}, Ln2;-><init>(B)V

    .line 66
    .line 67
    .line 68
    invoke-static {v0}, Ljava/util/concurrent/Executors;->newSingleThreadScheduledExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ScheduledExecutorService;

    .line 69
    .line 70
    .line 71
    move-result-object v0

    .line 72
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    sput-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->FORCED_CLOSE_TIMER:Ljava/util/concurrent/ScheduledExecutorService;

    .line 76
    .line 77
    return-void
.end method

.method public constructor <init>(Ljava/lang/String;Ljava/util/List;Ljava/util/List;Ljava/net/CookieHandler;Lcom/swmansion/worklets/networking/WebSocketListener;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Ljava/util/List<",
            "Li12;",
            ">;",
            "Ljava/net/CookieHandler;",
            "Lcom/swmansion/worklets/networking/WebSocketListener;",
            "Lsy0;",
            ")V"
        }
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
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->url:Ljava/lang/String;

    .line 20
    .line 21
    iput-object p2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocols:Ljava/util/List;

    .line 22
    .line 23
    iput-object p3, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->headers:Ljava/util/List;

    .line 24
    .line 25
    iput-object p4, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->cookieHandler:Ljava/net/CookieHandler;

    .line 26
    .line 27
    iput-object p5, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 28
    .line 29
    iput-object p6, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->onSettled:Lsy0;

    .line 30
    .line 31
    new-instance p1, Ljava/lang/Object;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 37
    .line 38
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 39
    .line 40
    const/4 p2, 0x0

    .line 41
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 42
    .line 43
    .line 44
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 45
    .line 46
    new-instance p1, Ljava/security/SecureRandom;

    .line 47
    .line 48
    invoke-direct {p1}, Ljava/security/SecureRandom;-><init>()V

    .line 49
    .line 50
    .line 51
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->random:Ljava/security/SecureRandom;

    .line 52
    .line 53
    new-instance p1, Ln2;

    .line 54
    .line 55
    const/16 p3, 0x9

    .line 56
    .line 57
    invoke-direct {p1, p3}, Ln2;-><init>(B)V

    .line 58
    .line 59
    .line 60
    invoke-static {p1}, Ljava/util/concurrent/Executors;->newSingleThreadExecutor(Ljava/util/concurrent/ThreadFactory;)Ljava/util/concurrent/ExecutorService;

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 65
    .line 66
    .line 67
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writer:Ljava/util/concurrent/ExecutorService;

    .line 68
    .line 69
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 70
    .line 71
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 72
    .line 73
    .line 74
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->pongPending:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 75
    .line 76
    return-void
.end method

.method private static final FORCED_CLOSE_TIMER$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "WorkletsWebSocketCloseTimer"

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

.method public static synthetic a(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->sendPong$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final abort(Ljava/lang/String;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
    if-eqz v1, :cond_0

    .line 11
    .line 12
    monitor-exit v0

    .line 13
    return-void

    .line 14
    :cond_0
    :try_start_1
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->failed:Z

    .line 15
    .line 16
    const/4 v2, 0x1

    .line 17
    iput-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->failed:Z

    .line 18
    .line 19
    iput-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    monitor-exit v0

    .line 22
    if-nez v1, :cond_1

    .line 23
    .line 24
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 25
    .line 26
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WebSocketListener;->onError(Ljava/lang/String;)V

    .line 27
    .line 28
    .line 29
    :cond_1
    const-string p1, ""

    .line 30
    .line 31
    const/4 v0, 0x0

    .line 32
    const/16 v1, 0x3ee

    .line 33
    .line 34
    invoke-direct {p0, v1, p1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settle(ILjava/lang/String;Z)V

    .line 35
    .line 36
    .line 37
    return-void

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    monitor-exit v0

    .line 40
    throw p0
.end method

.method public static final synthetic access$getCLOSE_PRIVATE_RANGE$cp()Lof1;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->CLOSE_PRIVATE_RANGE:Lof1;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getFORCED_CLOSE_TIMER$cp()Ljava/util/concurrent/ScheduledExecutorService;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->FORCED_CLOSE_TIMER:Ljava/util/concurrent/ScheduledExecutorService;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$getKNOWN_OPCODES$cp()Ljava/util/Set;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->KNOWN_OPCODES:Ljava/util/Set;

    .line 2
    .line 3
    return-object v0
.end method

.method public static synthetic b(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BLnc2;Lpc2;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->handleClose$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BLnc2;Lpc2;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->close$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final checkCleartextPermitted(Ljava/net/URI;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/net/URI;->getScheme()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "ws"

    .line 6
    .line 7
    invoke-static {p0, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    invoke-static {}, Landroid/security/NetworkSecurityPolicy;->getInstance()Landroid/security/NetworkSecurityPolicy;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 18
    .line 19
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->hostOf(Ljava/net/URI;)Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v1

    .line 23
    invoke-virtual {p0, v1}, Landroid/security/NetworkSecurityPolicy;->isCleartextTrafficPermitted(Ljava/lang/String;)Z

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    if-nez p0, :cond_0

    .line 28
    .line 29
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->hostOf(Ljava/net/URI;)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p0

    .line 33
    const-string p1, "Cleartext WebSocket traffic to "

    .line 34
    .line 35
    const-string v0, " is not permitted by the network security policy."

    .line 36
    .line 37
    invoke-static {p1, p0, v0}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 42
    .line 43
    .line 44
    :cond_0
    return-void
.end method

.method private static final close$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;
    .locals 1

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    invoke-direct {p0, v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writeFrame(I[B)V

    .line 4
    .line 5
    .line 6
    sget-object p0, Ln13;->a:Ln13;

    .line 7
    .line 8
    return-object p0
.end method

.method private final closePayload(I[B)[B
    .locals 2

    .line 1
    array-length p0, p2

    .line 2
    add-int/lit8 p0, p0, 0x2

    .line 3
    .line 4
    new-array p0, p0, [B

    .line 5
    .line 6
    ushr-int/lit8 v0, p1, 0x8

    .line 7
    .line 8
    int-to-byte v0, v0

    .line 9
    const/4 v1, 0x0

    .line 10
    aput-byte v0, p0, v1

    .line 11
    .line 12
    const/4 v0, 0x1

    .line 13
    int-to-byte p1, p1

    .line 14
    aput-byte p1, p0, v0

    .line 15
    .line 16
    const/16 p1, 0xc

    .line 17
    .line 18
    invoke-static {p2, p0, v1, v1, p1}, Lbb;->l([B[BIII)V

    .line 19
    .line 20
    .line 21
    return-object p0
.end method

.method private final closeQuietly(Ljava/net/Socket;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    :try_start_0
    invoke-virtual {p1}, Ljava/net/Socket;->close()V
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    .line 6
    :catch_0
    :cond_0
    return-void
.end method

.method private static final connect$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->run()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->scheduleForcedClose$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final enqueue(Lsy0;)V
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writer:Ljava/util/concurrent/ExecutorService;

    .line 2
    .line 3
    new-instance v1, Lsu2;

    .line 4
    .line 5
    const/16 v2, 0xf

    .line 6
    .line 7
    invoke-direct {v1, p1, p0, v2}, Lsu2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 8
    .line 9
    .line 10
    invoke-interface {v0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catch Ljava/util/concurrent/RejectedExecutionException; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :catch_0
    iget-object p0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 15
    .line 16
    invoke-virtual {p0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 17
    .line 18
    .line 19
    move-result p0

    .line 20
    if-eqz p0, :cond_0

    .line 21
    .line 22
    return-void

    .line 23
    :cond_0
    const-string p0, "Check failed."

    .line 24
    .line 25
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    return-void
.end method

.method private static final enqueue$lambda$0(Lsy0;Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 1

    .line 1
    :try_start_0
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;
    :try_end_0
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_0

    .line 2
    .line 3
    .line 4
    return-void

    .line 5
    :catch_0
    move-exception p0

    .line 6
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-virtual {p0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    :cond_0
    invoke-direct {p1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method private final enqueueData(I[B)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    new-instance v0, Lrj0;

    .line 11
    .line 12
    invoke-direct {v0, p0, p1, p2}, Lrj0;-><init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)V

    .line 13
    .line 14
    .line 15
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue(Lsy0;)V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :catchall_0
    move-exception p0

    .line 20
    monitor-exit v0

    .line 21
    throw p0
.end method

.method private static final enqueueData$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writeFrame(I[B)V

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 5
    .line 6
    array-length p1, p2

    .line 7
    int-to-long p1, p1

    .line 8
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/worklets/networking/WebSocketListener;->onFlushed(J)V

    .line 9
    .line 10
    .line 11
    sget-object p0, Ln13;->a:Ln13;

    .line 12
    .line 13
    return-object p0
.end method

.method public static synthetic f(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writer$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final fail(Ljava/lang/String;I)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->failed:Z

    .line 5
    .line 6
    if-nez v1, :cond_2

    .line 7
    .line 8
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 9
    .line 10
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-nez v1, :cond_2

    .line 15
    .line 16
    const/4 v1, 0x1

    .line 17
    iput-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->failed:Z

    .line 18
    .line 19
    iget-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z

    .line 20
    .line 21
    const/4 v3, 0x0

    .line 22
    if-nez v2, :cond_0

    .line 23
    .line 24
    iget-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->opened:Z

    .line 25
    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    move v2, v1

    .line 29
    goto :goto_0

    .line 30
    :cond_0
    move v2, v3

    .line 31
    :goto_0
    iput-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 32
    .line 33
    monitor-exit v0

    .line 34
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 35
    .line 36
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WebSocketListener;->onError(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    if-eqz v2, :cond_1

    .line 40
    .line 41
    new-instance p1, Lbn0;

    .line 42
    .line 43
    const/4 v0, 0x2

    .line 44
    invoke-direct {p1, p0, p2, v0}, Lbn0;-><init>(Ljava/lang/Object;IB)V

    .line 45
    .line 46
    .line 47
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue(Lsy0;)V

    .line 48
    .line 49
    .line 50
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->scheduleForcedClose()V

    .line 51
    .line 52
    .line 53
    return-void

    .line 54
    :cond_1
    const/16 p1, 0x3ee

    .line 55
    .line 56
    const-string p2, ""

    .line 57
    .line 58
    invoke-direct {p0, p1, p2, v3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settle(ILjava/lang/String;Z)V

    .line 59
    .line 60
    .line 61
    return-void

    .line 62
    :cond_2
    monitor-exit v0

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

.method private static final fail$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I)Ln13;
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    new-array v1, v0, [B

    .line 3
    .line 4
    invoke-direct {p0, p1, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closePayload(I[B)[B

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const/16 v1, 0x8

    .line 9
    .line 10
    invoke-direct {p0, v1, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writeFrame(I[B)V

    .line 11
    .line 12
    .line 13
    const/16 p1, 0x3ee

    .line 14
    .line 15
    const-string v1, ""

    .line 16
    .line 17
    invoke-direct {p0, p1, v1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settle(ILjava/lang/String;Z)V

    .line 18
    .line 19
    .line 20
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueueData$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;I[B)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic h(Lsy0;Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue$lambda$0(Lsy0;Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handleClose([B)V
    .locals 7

    .line 1
    array-length v0, p1

    .line 2
    const/4 v1, 0x1

    .line 3
    if-ne v0, v1, :cond_0

    .line 4
    .line 5
    const-string p1, "The peer sent a Close frame with a one byte payload."

    .line 6
    .line 7
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    new-instance v3, Lnc2;

    .line 12
    .line 13
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    const/16 v0, 0x3ed

    .line 17
    .line 18
    iput v0, v3, Lnc2;->W:I

    .line 19
    .line 20
    new-instance v4, Lpc2;

    .line 21
    .line 22
    invoke-direct {v4}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    const-string v0, ""

    .line 26
    .line 27
    iput-object v0, v4, Lpc2;->W:Ljava/lang/Object;

    .line 28
    .line 29
    array-length v0, p1

    .line 30
    const/4 v2, 0x2

    .line 31
    if-lt v0, v2, :cond_3

    .line 32
    .line 33
    const/4 v0, 0x0

    .line 34
    aget-byte v0, p1, v0

    .line 35
    .line 36
    and-int/lit16 v0, v0, 0xff

    .line 37
    .line 38
    shl-int/lit8 v0, v0, 0x8

    .line 39
    .line 40
    aget-byte v5, p1, v1

    .line 41
    .line 42
    and-int/lit16 v5, v5, 0xff

    .line 43
    .line 44
    or-int/2addr v0, v5

    .line 45
    iput v0, v3, Lnc2;->W:I

    .line 46
    .line 47
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->isValidReceivedCloseCode(I)Z

    .line 48
    .line 49
    .line 50
    move-result v0

    .line 51
    if-nez v0, :cond_1

    .line 52
    .line 53
    iget p1, v3, Lnc2;->W:I

    .line 54
    .line 55
    const-string v0, "The peer sent an invalid close code: "

    .line 56
    .line 57
    const-string v1, "."

    .line 58
    .line 59
    invoke-static {v0, p1, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object p1

    .line 63
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 64
    .line 65
    .line 66
    return-void

    .line 67
    :cond_1
    new-instance v0, Lcom/swmansion/worklets/networking/Utf8Validator;

    .line 68
    .line 69
    invoke-direct {v0}, Lcom/swmansion/worklets/networking/Utf8Validator;-><init>()V

    .line 70
    .line 71
    .line 72
    array-length v5, p1

    .line 73
    sub-int/2addr v5, v2

    .line 74
    invoke-virtual {v0, p1, v2, v5}, Lcom/swmansion/worklets/networking/Utf8Validator;->feed([BII)Z

    .line 75
    .line 76
    .line 77
    move-result v5

    .line 78
    if-eqz v5, :cond_2

    .line 79
    .line 80
    invoke-virtual {v0}, Lcom/swmansion/worklets/networking/Utf8Validator;->isComplete()Z

    .line 81
    .line 82
    .line 83
    move-result v0

    .line 84
    if-eqz v0, :cond_2

    .line 85
    .line 86
    new-instance v0, Ljava/lang/String;

    .line 87
    .line 88
    array-length v5, p1

    .line 89
    sub-int/2addr v5, v2

    .line 90
    sget-object v6, Lr00;->a:Ljava/nio/charset/Charset;

    .line 91
    .line 92
    invoke-direct {v0, p1, v2, v5, v6}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 93
    .line 94
    .line 95
    iput-object v0, v4, Lpc2;->W:Ljava/lang/Object;

    .line 96
    .line 97
    goto :goto_0

    .line 98
    :cond_2
    const-string p1, "The peer sent a close reason that is not valid UTF-8."

    .line 99
    .line 100
    const/16 v0, 0x3ef

    .line 101
    .line 102
    invoke-direct {p0, p1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 103
    .line 104
    .line 105
    return-void

    .line 106
    :cond_3
    :goto_0
    iget-object v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 107
    .line 108
    monitor-enter v2

    .line 109
    :try_start_0
    iget-boolean v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z

    .line 110
    .line 111
    iput-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 112
    .line 113
    monitor-exit v2

    .line 114
    if-nez v0, :cond_4

    .line 115
    .line 116
    new-instance v0, Lgs;

    .line 117
    .line 118
    const/4 v5, 0x4

    .line 119
    move-object v1, p0

    .line 120
    move-object v2, p1

    .line 121
    invoke-direct/range {v0 .. v5}, Lgs;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 122
    .line 123
    .line 124
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue(Lsy0;)V

    .line 125
    .line 126
    .line 127
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->scheduleForcedClose()V

    .line 128
    .line 129
    .line 130
    return-void

    .line 131
    :cond_4
    iget p1, v3, Lnc2;->W:I

    .line 132
    .line 133
    iget-object v0, v4, Lpc2;->W:Ljava/lang/Object;

    .line 134
    .line 135
    check-cast v0, Ljava/lang/String;

    .line 136
    .line 137
    invoke-direct {p0, p1, v0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settle(ILjava/lang/String;Z)V

    .line 138
    .line 139
    .line 140
    return-void

    .line 141
    :catchall_0
    move-exception v0

    .line 142
    move-object p0, v0

    .line 143
    monitor-exit v2

    .line 144
    throw p0
.end method

.method private static final handleClose$lambda$1(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BLnc2;Lpc2;)Ln13;
    .locals 1

    .line 1
    const/16 v0, 0x8

    .line 2
    .line 3
    invoke-direct {p0, v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writeFrame(I[B)V

    .line 4
    .line 5
    .line 6
    iget p1, p2, Lnc2;->W:I

    .line 7
    .line 8
    iget-object p2, p3, Lpc2;->W:Ljava/lang/Object;

    .line 9
    .line 10
    check-cast p2, Ljava/lang/String;

    .line 11
    .line 12
    const/4 p3, 0x1

    .line 13
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settle(ILjava/lang/String;Z)V

    .line 14
    .line 15
    .line 16
    sget-object p0, Ln13;->a:Ln13;

    .line 17
    .line 18
    return-object p0
.end method

.method private final handshake(Ljava/net/URI;)Ljava/lang/String;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->output:Ljava/io/OutputStream;

    .line 6
    .line 7
    const/4 v3, 0x0

    .line 8
    const-string v4, "Required value was null."

    .line 9
    .line 10
    if-eqz v2, :cond_12

    .line 11
    .line 12
    const/16 v5, 0x10

    .line 13
    .line 14
    new-array v5, v5, [B

    .line 15
    .line 16
    iget-object v6, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->random:Ljava/security/SecureRandom;

    .line 17
    .line 18
    invoke-virtual {v6, v5}, Ljava/security/SecureRandom;->nextBytes([B)V

    .line 19
    .line 20
    .line 21
    const/4 v6, 0x2

    .line 22
    invoke-static {v5, v6}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v5

    .line 26
    new-instance v7, Ljava/lang/StringBuilder;

    .line 27
    .line 28
    const-string v8, "GET "

    .line 29
    .line 30
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    sget-object v8, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 34
    .line 35
    invoke-virtual {v8, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->requestTarget(Ljava/net/URI;)Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v9

    .line 39
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 40
    .line 41
    .line 42
    const-string v9, " HTTP/1.1\r\nHost: "

    .line 43
    .line 44
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 45
    .line 46
    .line 47
    invoke-virtual {v8, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->hostHeader(Ljava/net/URI;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v9

    .line 51
    const-string v10, "\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: "

    .line 52
    .line 53
    const-string v11, "\r\nSec-WebSocket-Version: 13\r\n"

    .line 54
    .line 55
    invoke-static {v7, v9, v10, v5, v11}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 56
    .line 57
    .line 58
    iget-object v9, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocols:Ljava/util/List;

    .line 59
    .line 60
    invoke-interface {v9}, Ljava/util/Collection;->isEmpty()Z

    .line 61
    .line 62
    .line 63
    move-result v9

    .line 64
    const-string v10, "\r\n"

    .line 65
    .line 66
    if-nez v9, :cond_0

    .line 67
    .line 68
    const-string v9, "Sec-WebSocket-Protocol: "

    .line 69
    .line 70
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    iget-object v11, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocols:Ljava/util/List;

    .line 74
    .line 75
    const/4 v15, 0x0

    .line 76
    const/16 v16, 0x3e

    .line 77
    .line 78
    const-string v12, ", "

    .line 79
    .line 80
    const/4 v13, 0x0

    .line 81
    const/4 v14, 0x0

    .line 82
    invoke-static/range {v11 .. v16}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 83
    .line 84
    .line 85
    move-result-object v9

    .line 86
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    invoke-virtual {v7, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 90
    .line 91
    .line 92
    :cond_0
    invoke-virtual {v8, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->cookieUri(Ljava/net/URI;)Ljava/net/URI;

    .line 93
    .line 94
    .line 95
    move-result-object v1

    .line 96
    iget-object v8, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->cookieHandler:Ljava/net/CookieHandler;

    .line 97
    .line 98
    const-string v9, ": "

    .line 99
    .line 100
    if-eqz v8, :cond_2

    .line 101
    .line 102
    sget-object v11, Lwk0;->W:Lwk0;

    .line 103
    .line 104
    invoke-virtual {v8, v1, v11}, Ljava/net/CookieHandler;->get(Ljava/net/URI;Ljava/util/Map;)Ljava/util/Map;

    .line 105
    .line 106
    .line 107
    move-result-object v8

    .line 108
    if-eqz v8, :cond_2

    .line 109
    .line 110
    invoke-interface {v8}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 111
    .line 112
    .line 113
    move-result-object v8

    .line 114
    invoke-interface {v8}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 115
    .line 116
    .line 117
    move-result-object v8

    .line 118
    :cond_1
    :goto_0
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 119
    .line 120
    .line 121
    move-result v11

    .line 122
    if-eqz v11, :cond_2

    .line 123
    .line 124
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 125
    .line 126
    .line 127
    move-result-object v11

    .line 128
    check-cast v11, Ljava/util/Map$Entry;

    .line 129
    .line 130
    invoke-interface {v11}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v12

    .line 134
    check-cast v12, Ljava/lang/String;

    .line 135
    .line 136
    invoke-interface {v11}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 137
    .line 138
    .line 139
    move-result-object v11

    .line 140
    move-object v13, v11

    .line 141
    check-cast v13, Ljava/util/List;

    .line 142
    .line 143
    if-eqz v12, :cond_1

    .line 144
    .line 145
    invoke-virtual {v13}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 146
    .line 147
    .line 148
    invoke-interface {v13}, Ljava/util/Collection;->isEmpty()Z

    .line 149
    .line 150
    .line 151
    move-result v11

    .line 152
    if-nez v11, :cond_1

    .line 153
    .line 154
    invoke-virtual {v7, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 155
    .line 156
    .line 157
    invoke-virtual {v7, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 158
    .line 159
    .line 160
    const/16 v17, 0x0

    .line 161
    .line 162
    const/16 v18, 0x3e

    .line 163
    .line 164
    const-string v14, "; "

    .line 165
    .line 166
    const/4 v15, 0x0

    .line 167
    const/16 v16, 0x0

    .line 168
    .line 169
    invoke-static/range {v13 .. v18}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 170
    .line 171
    .line 172
    move-result-object v11

    .line 173
    invoke-virtual {v7, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    invoke-virtual {v7, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 177
    .line 178
    .line 179
    goto :goto_0

    .line 180
    :cond_2
    iget-object v8, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->headers:Ljava/util/List;

    .line 181
    .line 182
    invoke-interface {v8}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 183
    .line 184
    .line 185
    move-result-object v8

    .line 186
    :goto_1
    invoke-interface {v8}, Ljava/util/Iterator;->hasNext()Z

    .line 187
    .line 188
    .line 189
    move-result v11

    .line 190
    if-eqz v11, :cond_3

    .line 191
    .line 192
    invoke-interface {v8}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 193
    .line 194
    .line 195
    move-result-object v11

    .line 196
    check-cast v11, Li12;

    .line 197
    .line 198
    iget-object v12, v11, Li12;->W:Ljava/lang/Object;

    .line 199
    .line 200
    check-cast v12, Ljava/lang/String;

    .line 201
    .line 202
    iget-object v11, v11, Li12;->X:Ljava/lang/Object;

    .line 203
    .line 204
    check-cast v11, Ljava/lang/String;

    .line 205
    .line 206
    invoke-static {v7, v12, v9, v11, v10}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 207
    .line 208
    .line 209
    goto :goto_1

    .line 210
    :cond_3
    invoke-virtual {v7, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 211
    .line 212
    .line 213
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 214
    .line 215
    .line 216
    move-result-object v7

    .line 217
    sget-object v8, Lr00;->a:Ljava/nio/charset/Charset;

    .line 218
    .line 219
    invoke-virtual {v7, v8}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 220
    .line 221
    .line 222
    move-result-object v7

    .line 223
    invoke-virtual {v7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 224
    .line 225
    .line 226
    invoke-virtual {v2, v7}, Ljava/io/OutputStream;->write([B)V

    .line 227
    .line 228
    .line 229
    invoke-virtual {v2}, Ljava/io/OutputStream;->flush()V

    .line 230
    .line 231
    .line 232
    iget-object v2, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->input:Ljava/io/DataInputStream;

    .line 233
    .line 234
    if-eqz v2, :cond_11

    .line 235
    .line 236
    invoke-direct {v0, v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readHttpResponse(Ljava/io/DataInputStream;)Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;

    .line 237
    .line 238
    .line 239
    move-result-object v2

    .line 240
    invoke-virtual {v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->getStatusCode()I

    .line 241
    .line 242
    .line 243
    move-result v4

    .line 244
    const/16 v7, 0x65

    .line 245
    .line 246
    const-string v8, "\'"

    .line 247
    .line 248
    if-ne v4, v7, :cond_10

    .line 249
    .line 250
    const-string v4, "Upgrade"

    .line 251
    .line 252
    invoke-virtual {v2, v4}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->header(Ljava/lang/String;)Ljava/lang/String;

    .line 253
    .line 254
    .line 255
    move-result-object v4

    .line 256
    const-string v7, "websocket"

    .line 257
    .line 258
    invoke-static {v4, v7}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 259
    .line 260
    .line 261
    move-result v7

    .line 262
    if-eqz v7, :cond_f

    .line 263
    .line 264
    const-string v4, "Connection"

    .line 265
    .line 266
    invoke-virtual {v2, v4}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->header(Ljava/lang/String;)Ljava/lang/String;

    .line 267
    .line 268
    .line 269
    move-result-object v4

    .line 270
    const-string v7, ""

    .line 271
    .line 272
    if-nez v4, :cond_4

    .line 273
    .line 274
    move-object v4, v7

    .line 275
    :cond_4
    const/4 v9, 0x1

    .line 276
    new-array v9, v9, [C

    .line 277
    .line 278
    const/16 v10, 0x2c

    .line 279
    .line 280
    const/4 v11, 0x0

    .line 281
    aput-char v10, v9, v11

    .line 282
    .line 283
    const/4 v10, 0x6

    .line 284
    invoke-static {v4, v9, v10}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 285
    .line 286
    .line 287
    move-result-object v9

    .line 288
    invoke-interface {v9}, Ljava/util/Collection;->isEmpty()Z

    .line 289
    .line 290
    .line 291
    move-result v10

    .line 292
    if-nez v10, :cond_e

    .line 293
    .line 294
    invoke-interface {v9}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 295
    .line 296
    .line 297
    move-result-object v9

    .line 298
    :cond_5
    invoke-interface {v9}, Ljava/util/Iterator;->hasNext()Z

    .line 299
    .line 300
    .line 301
    move-result v10

    .line 302
    if-eqz v10, :cond_e

    .line 303
    .line 304
    invoke-interface {v9}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 305
    .line 306
    .line 307
    move-result-object v10

    .line 308
    check-cast v10, Ljava/lang/String;

    .line 309
    .line 310
    invoke-static {v10}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 311
    .line 312
    .line 313
    move-result-object v10

    .line 314
    invoke-virtual {v10}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 315
    .line 316
    .line 317
    move-result-object v10

    .line 318
    const-string v11, "upgrade"

    .line 319
    .line 320
    invoke-static {v10, v11}, Lzq2;->j(Ljava/lang/String;Ljava/lang/String;)Z

    .line 321
    .line 322
    .line 323
    move-result v10

    .line 324
    if-eqz v10, :cond_5

    .line 325
    .line 326
    const-string v4, "SHA-1"

    .line 327
    .line 328
    invoke-static {v4}, Ljava/security/MessageDigest;->getInstance(Ljava/lang/String;)Ljava/security/MessageDigest;

    .line 329
    .line 330
    .line 331
    move-result-object v4

    .line 332
    const-string v9, "258EAFA5-E914-47DA-95CA-C5AB0DC85B11"

    .line 333
    .line 334
    invoke-static {v5, v9}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 335
    .line 336
    .line 337
    move-result-object v5

    .line 338
    sget-object v9, Lr00;->b:Ljava/nio/charset/Charset;

    .line 339
    .line 340
    invoke-virtual {v5, v9}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 341
    .line 342
    .line 343
    move-result-object v5

    .line 344
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 345
    .line 346
    .line 347
    invoke-virtual {v4, v5}, Ljava/security/MessageDigest;->digest([B)[B

    .line 348
    .line 349
    .line 350
    move-result-object v4

    .line 351
    invoke-static {v4, v6}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 352
    .line 353
    .line 354
    move-result-object v4

    .line 355
    const-string v5, "Sec-WebSocket-Accept"

    .line 356
    .line 357
    invoke-virtual {v2, v5}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->header(Ljava/lang/String;)Ljava/lang/String;

    .line 358
    .line 359
    .line 360
    move-result-object v5

    .line 361
    invoke-static {v5, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 362
    .line 363
    .line 364
    move-result v6

    .line 365
    if-eqz v6, :cond_d

    .line 366
    .line 367
    const-string v4, "Sec-WebSocket-Extensions"

    .line 368
    .line 369
    invoke-virtual {v2, v4}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->header(Ljava/lang/String;)Ljava/lang/String;

    .line 370
    .line 371
    .line 372
    move-result-object v4

    .line 373
    if-nez v4, :cond_c

    .line 374
    .line 375
    const-string v4, "Sec-WebSocket-Protocol"

    .line 376
    .line 377
    invoke-virtual {v2, v4}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->header(Ljava/lang/String;)Ljava/lang/String;

    .line 378
    .line 379
    .line 380
    move-result-object v4

    .line 381
    if-eqz v4, :cond_6

    .line 382
    .line 383
    move-object v7, v4

    .line 384
    :cond_6
    invoke-virtual {v7}, Ljava/lang/String;->length()I

    .line 385
    .line 386
    .line 387
    move-result v4

    .line 388
    if-lez v4, :cond_a

    .line 389
    .line 390
    iget-object v4, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocols:Ljava/util/List;

    .line 391
    .line 392
    if-eqz v4, :cond_7

    .line 393
    .line 394
    invoke-interface {v4}, Ljava/util/Collection;->isEmpty()Z

    .line 395
    .line 396
    .line 397
    move-result v5

    .line 398
    if-nez v5, :cond_9

    .line 399
    .line 400
    :cond_7
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 401
    .line 402
    .line 403
    move-result-object v4

    .line 404
    :cond_8
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 405
    .line 406
    .line 407
    move-result v5

    .line 408
    if-eqz v5, :cond_9

    .line 409
    .line 410
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 411
    .line 412
    .line 413
    move-result-object v5

    .line 414
    check-cast v5, Ljava/lang/String;

    .line 415
    .line 416
    invoke-static {v5, v7}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 417
    .line 418
    .line 419
    move-result v5

    .line 420
    if-eqz v5, :cond_8

    .line 421
    .line 422
    goto :goto_2

    .line 423
    :cond_9
    const-string v0, "The server selected a subprotocol that was not requested: \'"

    .line 424
    .line 425
    invoke-static {v0, v7, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 426
    .line 427
    .line 428
    move-result-object v0

    .line 429
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 430
    .line 431
    .line 432
    return-object v3

    .line 433
    :cond_a
    :goto_2
    iget-object v0, v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->cookieHandler:Ljava/net/CookieHandler;

    .line 434
    .line 435
    if-eqz v0, :cond_b

    .line 436
    .line 437
    invoke-virtual {v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->getHeaders()Ljava/util/Map;

    .line 438
    .line 439
    .line 440
    move-result-object v2

    .line 441
    invoke-virtual {v0, v1, v2}, Ljava/net/CookieHandler;->put(Ljava/net/URI;Ljava/util/Map;)V

    .line 442
    .line 443
    .line 444
    :cond_b
    return-object v7

    .line 445
    :cond_c
    const-string v0, "The server negotiated an extension that was not requested."

    .line 446
    .line 447
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 448
    .line 449
    .line 450
    return-object v3

    .line 451
    :cond_d
    const-string v0, "Expected \'Sec-WebSocket-Accept\' header value \'"

    .line 452
    .line 453
    const-string v1, "\' but was \'"

    .line 454
    .line 455
    invoke-static {v0, v4, v1, v5, v8}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 456
    .line 457
    .line 458
    move-result-object v0

    .line 459
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 460
    .line 461
    .line 462
    return-object v3

    .line 463
    :cond_e
    const-string v0, "Expected \'Connection\' header value \'Upgrade\' but was \'"

    .line 464
    .line 465
    invoke-static {v0, v4, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 466
    .line 467
    .line 468
    move-result-object v0

    .line 469
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 470
    .line 471
    .line 472
    return-object v3

    .line 473
    :cond_f
    const-string v0, "Expected \'Upgrade\' header value \'websocket\' but was \'"

    .line 474
    .line 475
    invoke-static {v0, v4, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 476
    .line 477
    .line 478
    move-result-object v0

    .line 479
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 480
    .line 481
    .line 482
    return-object v3

    .line 483
    :cond_10
    invoke-virtual {v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->getStatusLine()Ljava/lang/String;

    .line 484
    .line 485
    .line 486
    move-result-object v0

    .line 487
    const-string v1, "Expected HTTP 101 response but was \'"

    .line 488
    .line 489
    invoke-static {v1, v0, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 490
    .line 491
    .line 492
    move-result-object v0

    .line 493
    invoke-static {v0}, Lkk;->r(Ljava/lang/String;)V

    .line 494
    .line 495
    .line 496
    return-object v3

    .line 497
    :cond_11
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 498
    .line 499
    .line 500
    return-object v3

    .line 501
    :cond_12
    invoke-static {v4}, Lyt2;->d(Ljava/lang/String;)V

    .line 502
    .line 503
    .line 504
    return-object v3
.end method

.method public static synthetic i(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->connect$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final isValidReceivedCloseCode(I)Z
    .locals 1

    .line 1
    const/16 p0, 0x3e8

    .line 2
    .line 3
    if-gt p0, p1, :cond_0

    .line 4
    .line 5
    const/16 p0, 0x3ec

    .line 6
    .line 7
    if-lt p1, p0, :cond_2

    .line 8
    .line 9
    :cond_0
    const/16 p0, 0x3ef

    .line 10
    .line 11
    if-gt p0, p1, :cond_1

    .line 12
    .line 13
    const/16 p0, 0x3f7

    .line 14
    .line 15
    if-lt p1, p0, :cond_2

    .line 16
    .line 17
    :cond_1
    sget-object p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->CLOSE_PRIVATE_RANGE:Lof1;

    .line 18
    .line 19
    iget v0, p0, Lmf1;->W:I

    .line 20
    .line 21
    iget p0, p0, Lmf1;->X:I

    .line 22
    .line 23
    if-gt p1, p0, :cond_3

    .line 24
    .line 25
    if-gt v0, p1, :cond_3

    .line 26
    .line 27
    :cond_2
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :cond_3
    const/4 p0, 0x0

    .line 30
    return p0
.end method

.method public static synthetic j(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->FORCED_CLOSE_TIMER$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final openSocket(Ljava/net/URI;)Ljava/net/Socket;
    .locals 7

    .line 1
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 2
    .line 3
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->hostOf(Ljava/net/URI;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->portOf(Ljava/net/URI;)I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-direct {p0, p1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->selectProxy(Ljava/net/URI;I)Ljava/net/Proxy;

    .line 12
    .line 13
    .line 14
    move-result-object v2

    .line 15
    invoke-virtual {v2}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 16
    .line 17
    .line 18
    move-result-object v3

    .line 19
    sget-object v4, Ljava/net/Proxy$Type;->SOCKS:Ljava/net/Proxy$Type;

    .line 20
    .line 21
    if-ne v3, v4, :cond_0

    .line 22
    .line 23
    new-instance v3, Ljava/net/Socket;

    .line 24
    .line 25
    invoke-direct {v3, v2}, Ljava/net/Socket;-><init>(Ljava/net/Proxy;)V

    .line 26
    .line 27
    .line 28
    goto :goto_0

    .line 29
    :cond_0
    new-instance v3, Ljava/net/Socket;

    .line 30
    .line 31
    invoke-direct {v3}, Ljava/net/Socket;-><init>()V

    .line 32
    .line 33
    .line 34
    :goto_0
    invoke-direct {p0, v3}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->register(Ljava/net/Socket;)Ljava/net/Socket;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    const/16 v4, 0x7530

    .line 39
    .line 40
    invoke-virtual {v3, v4}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {v2}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 44
    .line 45
    .line 46
    move-result-object v5

    .line 47
    if-nez v5, :cond_1

    .line 48
    .line 49
    const/4 v5, -0x1

    .line 50
    goto :goto_1

    .line 51
    :cond_1
    sget-object v6, Lcom/swmansion/worklets/networking/WorkletsWebSocket$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 52
    .line 53
    invoke-virtual {v5}, Ljava/lang/Enum;->ordinal()I

    .line 54
    .line 55
    .line 56
    move-result v5

    .line 57
    aget v5, v6, v5

    .line 58
    .line 59
    :goto_1
    const/4 v6, 0x1

    .line 60
    if-ne v5, v6, :cond_2

    .line 61
    .line 62
    invoke-virtual {v2}, Ljava/net/Proxy;->address()Ljava/net/SocketAddress;

    .line 63
    .line 64
    .line 65
    move-result-object v2

    .line 66
    invoke-virtual {v3, v2, v4}, Ljava/net/Socket;->connect(Ljava/net/SocketAddress;I)V

    .line 67
    .line 68
    .line 69
    invoke-direct {p0, v3, v1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->tunnelThroughProxy(Ljava/net/Socket;Ljava/lang/String;I)V

    .line 70
    .line 71
    .line 72
    goto :goto_2

    .line 73
    :cond_2
    new-instance v2, Ljava/net/InetSocketAddress;

    .line 74
    .line 75
    invoke-direct {v2, v1, v0}, Ljava/net/InetSocketAddress;-><init>(Ljava/lang/String;I)V

    .line 76
    .line 77
    .line 78
    invoke-virtual {v3, v2, v4}, Ljava/net/Socket;->connect(Ljava/net/SocketAddress;I)V

    .line 79
    .line 80
    .line 81
    :goto_2
    invoke-virtual {v3, v6}, Ljava/net/Socket;->setTcpNoDelay(Z)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p1}, Ljava/net/URI;->getScheme()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object p1

    .line 88
    const-string v2, "wss"

    .line 89
    .line 90
    invoke-static {p1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result p1

    .line 94
    if-nez p1, :cond_3

    .line 95
    .line 96
    return-object v3

    .line 97
    :cond_3
    invoke-static {}, Ljavax/net/ssl/SSLSocketFactory;->getDefault()Ljavax/net/SocketFactory;

    .line 98
    .line 99
    .line 100
    move-result-object p1

    .line 101
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 102
    .line 103
    .line 104
    check-cast p1, Ljavax/net/ssl/SSLSocketFactory;

    .line 105
    .line 106
    invoke-virtual {p1, v3, v1, v0, v6}, Ljavax/net/ssl/SSLSocketFactory;->createSocket(Ljava/net/Socket;Ljava/lang/String;IZ)Ljava/net/Socket;

    .line 107
    .line 108
    .line 109
    move-result-object p1

    .line 110
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 111
    .line 112
    .line 113
    check-cast p1, Ljavax/net/ssl/SSLSocket;

    .line 114
    .line 115
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->register(Ljava/net/Socket;)Ljava/net/Socket;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    check-cast p0, Ljavax/net/ssl/SSLSocket;

    .line 120
    .line 121
    invoke-virtual {p0}, Ljavax/net/ssl/SSLSocket;->getSSLParameters()Ljavax/net/ssl/SSLParameters;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    const-string v0, "HTTPS"

    .line 126
    .line 127
    invoke-virtual {p1, v0}, Ljavax/net/ssl/SSLParameters;->setEndpointIdentificationAlgorithm(Ljava/lang/String;)V

    .line 128
    .line 129
    .line 130
    invoke-virtual {p0, p1}, Ljavax/net/ssl/SSLSocket;->setSSLParameters(Ljavax/net/ssl/SSLParameters;)V

    .line 131
    .line 132
    .line 133
    invoke-virtual {p0, v4}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 134
    .line 135
    .line 136
    invoke-virtual {p0}, Ljavax/net/ssl/SSLSocket;->startHandshake()V

    .line 137
    .line 138
    .line 139
    invoke-static {}, Ljavax/net/ssl/HttpsURLConnection;->getDefaultHostnameVerifier()Ljavax/net/ssl/HostnameVerifier;

    .line 140
    .line 141
    .line 142
    move-result-object p1

    .line 143
    invoke-virtual {p0}, Ljavax/net/ssl/SSLSocket;->getSession()Ljavax/net/ssl/SSLSession;

    .line 144
    .line 145
    .line 146
    move-result-object v0

    .line 147
    invoke-interface {p1, v1, v0}, Ljavax/net/ssl/HostnameVerifier;->verify(Ljava/lang/String;Ljavax/net/ssl/SSLSession;)Z

    .line 148
    .line 149
    .line 150
    move-result p1

    .line 151
    if-eqz p1, :cond_4

    .line 152
    .line 153
    return-object p0

    .line 154
    :cond_4
    const-string p0, "The TLS certificate does not match the host "

    .line 155
    .line 156
    const-string p1, "."

    .line 157
    .line 158
    invoke-static {p0, v1, p1}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 159
    .line 160
    .line 161
    move-result-object p0

    .line 162
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 163
    .line 164
    .line 165
    const/4 p0, 0x0

    .line 166
    return-object p0
.end method

.method private final protocolError(Ljava/lang/String;)V
    .locals 1

    .line 1
    const/16 v0, 0x3ea

    .line 2
    .line 3
    invoke-direct {p0, p1, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final readFrames()V
    .locals 15

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->input:Ljava/io/DataInputStream;

    .line 2
    .line 3
    if-eqz v0, :cond_12

    .line 4
    .line 5
    new-instance v1, Ljava/io/ByteArrayOutputStream;

    .line 6
    .line 7
    invoke-direct {v1}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 8
    .line 9
    .line 10
    new-instance v2, Lcom/swmansion/worklets/networking/Utf8Validator;

    .line 11
    .line 12
    invoke-direct {v2}, Lcom/swmansion/worklets/networking/Utf8Validator;-><init>()V

    .line 13
    .line 14
    .line 15
    const/4 v3, -0x1

    .line 16
    :goto_0
    move v4, v3

    .line 17
    :cond_0
    :goto_1
    invoke-virtual {v0}, Ljava/io/DataInputStream;->readUnsignedByte()I

    .line 18
    .line 19
    .line 20
    move-result v5

    .line 21
    invoke-virtual {v0}, Ljava/io/DataInputStream;->readUnsignedByte()I

    .line 22
    .line 23
    .line 24
    move-result v6

    .line 25
    and-int/lit16 v7, v5, 0x80

    .line 26
    .line 27
    const/4 v8, 0x0

    .line 28
    const/4 v9, 0x1

    .line 29
    if-eqz v7, :cond_1

    .line 30
    .line 31
    move v7, v9

    .line 32
    goto :goto_2

    .line 33
    :cond_1
    move v7, v8

    .line 34
    :goto_2
    and-int/lit8 v10, v5, 0x70

    .line 35
    .line 36
    if-eqz v10, :cond_2

    .line 37
    .line 38
    const-string v0, "The peer used a reserved bit."

    .line 39
    .line 40
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 41
    .line 42
    .line 43
    return-void

    .line 44
    :cond_2
    and-int/lit8 v10, v5, 0xf

    .line 45
    .line 46
    and-int/lit16 v11, v6, 0x80

    .line 47
    .line 48
    if-eqz v11, :cond_3

    .line 49
    .line 50
    const-string v0, "The peer sent a masked frame."

    .line 51
    .line 52
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 53
    .line 54
    .line 55
    return-void

    .line 56
    :cond_3
    and-int/lit8 v6, v6, 0x7f

    .line 57
    .line 58
    invoke-direct {p0, v6, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readPayloadLength(ILjava/io/DataInputStream;)Ljava/lang/Long;

    .line 59
    .line 60
    .line 61
    move-result-object v6

    .line 62
    if-eqz v6, :cond_11

    .line 63
    .line 64
    invoke-virtual {v6}, Ljava/lang/Long;->longValue()J

    .line 65
    .line 66
    .line 67
    move-result-wide v11

    .line 68
    and-int/lit8 v5, v5, 0x8

    .line 69
    .line 70
    if-eqz v5, :cond_4

    .line 71
    .line 72
    move v5, v9

    .line 73
    goto :goto_3

    .line 74
    :cond_4
    move v5, v8

    .line 75
    :goto_3
    if-eqz v5, :cond_6

    .line 76
    .line 77
    if-eqz v7, :cond_5

    .line 78
    .line 79
    const-wide/16 v13, 0x7d

    .line 80
    .line 81
    cmp-long v6, v11, v13

    .line 82
    .line 83
    if-lez v6, :cond_6

    .line 84
    .line 85
    :cond_5
    const-string v0, "The peer sent an invalid control frame."

    .line 86
    .line 87
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :cond_6
    sget-object v6, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->KNOWN_OPCODES:Ljava/util/Set;

    .line 92
    .line 93
    invoke-static {v10}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 94
    .line 95
    .line 96
    move-result-object v13

    .line 97
    invoke-interface {v6, v13}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result v6

    .line 101
    if-nez v6, :cond_7

    .line 102
    .line 103
    const-string v0, "The peer used an unknown opcode: "

    .line 104
    .line 105
    const-string v1, "."

    .line 106
    .line 107
    invoke-static {v0, v10, v1}, Lc70;->i(Ljava/lang/String;ILjava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v0

    .line 111
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 112
    .line 113
    .line 114
    return-void

    .line 115
    :cond_7
    if-eqz v5, :cond_9

    .line 116
    .line 117
    long-to-int v5, v11

    .line 118
    new-array v5, v5, [B

    .line 119
    .line 120
    invoke-virtual {v0, v5}, Ljava/io/DataInputStream;->readFully([B)V

    .line 121
    .line 122
    .line 123
    const/16 v6, 0x8

    .line 124
    .line 125
    if-eq v10, v6, :cond_8

    .line 126
    .line 127
    const/16 v6, 0x9

    .line 128
    .line 129
    if-ne v10, v6, :cond_0

    .line 130
    .line 131
    invoke-direct {p0, v5}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->sendPong([B)V

    .line 132
    .line 133
    .line 134
    goto :goto_1

    .line 135
    :cond_8
    invoke-direct {p0, v5}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->handleClose([B)V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :cond_9
    if-nez v10, :cond_a

    .line 140
    .line 141
    if-ne v4, v3, :cond_c

    .line 142
    .line 143
    const-string v0, "The peer sent a continuation frame without a message."

    .line 144
    .line 145
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 146
    .line 147
    .line 148
    return-void

    .line 149
    :cond_a
    if-eq v4, v3, :cond_b

    .line 150
    .line 151
    const-string v0, "The peer started a message inside a fragmented message."

    .line 152
    .line 153
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    return-void

    .line 157
    :cond_b
    move v4, v10

    .line 158
    :cond_c
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 159
    .line 160
    .line 161
    move-result v5

    .line 162
    int-to-long v5, v5

    .line 163
    add-long/2addr v5, v11

    .line 164
    const-wide/32 v13, 0x1000000

    .line 165
    .line 166
    .line 167
    cmp-long v5, v5, v13

    .line 168
    .line 169
    if-lez v5, :cond_d

    .line 170
    .line 171
    const-string v0, "The peer sent a message larger than 16777216 bytes."

    .line 172
    .line 173
    const/16 v1, 0x3f1

    .line 174
    .line 175
    invoke-direct {p0, v0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 176
    .line 177
    .line 178
    return-void

    .line 179
    :cond_d
    long-to-int v5, v11

    .line 180
    new-array v6, v5, [B

    .line 181
    .line 182
    invoke-virtual {v0, v6}, Ljava/io/DataInputStream;->readFully([B)V

    .line 183
    .line 184
    .line 185
    const/16 v10, 0x3ef

    .line 186
    .line 187
    const-string v11, "The peer sent a text frame that is not valid UTF-8."

    .line 188
    .line 189
    if-ne v4, v9, :cond_e

    .line 190
    .line 191
    invoke-virtual {v2, v6, v8, v5}, Lcom/swmansion/worklets/networking/Utf8Validator;->feed([BII)Z

    .line 192
    .line 193
    .line 194
    move-result v5

    .line 195
    if-nez v5, :cond_e

    .line 196
    .line 197
    invoke-direct {p0, v11, v10}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 198
    .line 199
    .line 200
    return-void

    .line 201
    :cond_e
    invoke-virtual {v1, v6}, Ljava/io/OutputStream;->write([B)V

    .line 202
    .line 203
    .line 204
    if-eqz v7, :cond_0

    .line 205
    .line 206
    if-ne v4, v9, :cond_10

    .line 207
    .line 208
    invoke-virtual {v2}, Lcom/swmansion/worklets/networking/Utf8Validator;->isComplete()Z

    .line 209
    .line 210
    .line 211
    move-result v4

    .line 212
    if-nez v4, :cond_f

    .line 213
    .line 214
    invoke-direct {p0, v11, v10}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 215
    .line 216
    .line 217
    return-void

    .line 218
    :cond_f
    iget-object v4, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 219
    .line 220
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 221
    .line 222
    .line 223
    move-result-object v5

    .line 224
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 225
    .line 226
    .line 227
    sget-object v6, Lr00;->a:Ljava/nio/charset/Charset;

    .line 228
    .line 229
    new-instance v7, Ljava/lang/String;

    .line 230
    .line 231
    invoke-direct {v7, v5, v6}, Ljava/lang/String;-><init>([BLjava/nio/charset/Charset;)V

    .line 232
    .line 233
    .line 234
    invoke-virtual {v4, v7}, Lcom/swmansion/worklets/networking/WebSocketListener;->onTextMessage(Ljava/lang/String;)V

    .line 235
    .line 236
    .line 237
    goto :goto_4

    .line 238
    :cond_10
    iget-object v4, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 239
    .line 240
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 241
    .line 242
    .line 243
    move-result-object v5

    .line 244
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 245
    .line 246
    .line 247
    invoke-virtual {v4, v5}, Lcom/swmansion/worklets/networking/WebSocketListener;->onBinaryMessage([B)V

    .line 248
    .line 249
    .line 250
    :goto_4
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->reset()V

    .line 251
    .line 252
    .line 253
    goto/16 :goto_0

    .line 254
    .line 255
    :cond_11
    return-void

    .line 256
    :cond_12
    const-string p0, "Required value was null."

    .line 257
    .line 258
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 259
    .line 260
    .line 261
    return-void
.end method

.method private final readHttpResponse(Ljava/io/DataInputStream;)Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;
    .locals 10

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readLine(Ljava/io/InputStream;)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    const/4 v1, 0x1

    .line 6
    new-array v2, v1, [C

    .line 7
    .line 8
    const/16 v3, 0x20

    .line 9
    .line 10
    const/4 v4, 0x0

    .line 11
    aput-char v3, v2, v4

    .line 12
    .line 13
    const/4 v3, 0x2

    .line 14
    invoke-static {v0, v2, v3}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 19
    .line 20
    .line 21
    move-result v5

    .line 22
    const/4 v6, 0x0

    .line 23
    const-string v7, "Unexpected status line \'"

    .line 24
    .line 25
    const-string v8, "\'"

    .line 26
    .line 27
    if-lt v5, v3, :cond_5

    .line 28
    .line 29
    invoke-interface {v2, v4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    check-cast v3, Ljava/lang/String;

    .line 34
    .line 35
    const-string v5, "HTTP/1."

    .line 36
    .line 37
    invoke-static {v3, v5, v4}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    if-eqz v3, :cond_5

    .line 42
    .line 43
    invoke-interface {v2, v1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    check-cast v1, Ljava/lang/String;

    .line 48
    .line 49
    invoke-static {v1}, Lyq2;->g(Ljava/lang/String;)Ljava/lang/Integer;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    if-eqz v1, :cond_4

    .line 54
    .line 55
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 56
    .line 57
    .line 58
    move-result v1

    .line 59
    new-instance v2, Ljava/util/LinkedHashMap;

    .line 60
    .line 61
    invoke-direct {v2}, Ljava/util/LinkedHashMap;-><init>()V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 65
    .line 66
    .line 67
    move-result v3

    .line 68
    :goto_0
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readLine(Ljava/io/InputStream;)Ljava/lang/String;

    .line 69
    .line 70
    .line 71
    move-result-object v5

    .line 72
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 73
    .line 74
    .line 75
    move-result v7

    .line 76
    if-nez v7, :cond_0

    .line 77
    .line 78
    new-instance p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;

    .line 79
    .line 80
    invoke-direct {p0, v0, v1, v2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;-><init>(Ljava/lang/String;ILjava/util/Map;)V

    .line 81
    .line 82
    .line 83
    return-object p0

    .line 84
    :cond_0
    invoke-virtual {v5}, Ljava/lang/String;->length()I

    .line 85
    .line 86
    .line 87
    move-result v7

    .line 88
    add-int/2addr v3, v7

    .line 89
    const/high16 v7, 0x10000

    .line 90
    .line 91
    if-gt v3, v7, :cond_3

    .line 92
    .line 93
    const/16 v7, 0x3a

    .line 94
    .line 95
    const/4 v9, 0x6

    .line 96
    invoke-static {v5, v7, v4, v9}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    if-lez v7, :cond_2

    .line 101
    .line 102
    invoke-virtual {v5, v4, v7}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 103
    .line 104
    .line 105
    move-result-object v9

    .line 106
    invoke-static {v9}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 107
    .line 108
    .line 109
    move-result-object v9

    .line 110
    invoke-virtual {v9}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v9

    .line 114
    add-int/lit8 v7, v7, 0x1

    .line 115
    .line 116
    invoke-virtual {v5, v7}, Ljava/lang/String;->substring(I)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v5

    .line 120
    invoke-static {v5}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 121
    .line 122
    .line 123
    move-result-object v5

    .line 124
    invoke-virtual {v5}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 125
    .line 126
    .line 127
    move-result-object v5

    .line 128
    invoke-virtual {v2, v9}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 129
    .line 130
    .line 131
    move-result-object v7

    .line 132
    if-nez v7, :cond_1

    .line 133
    .line 134
    new-instance v7, Ljava/util/ArrayList;

    .line 135
    .line 136
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 137
    .line 138
    .line 139
    invoke-interface {v2, v9, v7}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 140
    .line 141
    .line 142
    :cond_1
    check-cast v7, Ljava/util/List;

    .line 143
    .line 144
    invoke-interface {v7, v5}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 145
    .line 146
    .line 147
    goto :goto_0

    .line 148
    :cond_2
    const-string p0, "Unexpected header line \'"

    .line 149
    .line 150
    invoke-static {p0, v5, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 151
    .line 152
    .line 153
    move-result-object p0

    .line 154
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 155
    .line 156
    .line 157
    return-object v6

    .line 158
    :cond_3
    const-string p0, "The handshake response is too large."

    .line 159
    .line 160
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 161
    .line 162
    .line 163
    return-object v6

    .line 164
    :cond_4
    invoke-static {v7, v0, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 165
    .line 166
    .line 167
    move-result-object p0

    .line 168
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 169
    .line 170
    .line 171
    return-object v6

    .line 172
    :cond_5
    invoke-static {v7, v0, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 173
    .line 174
    .line 175
    move-result-object p0

    .line 176
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 177
    .line 178
    .line 179
    return-object v6
.end method

.method private final readLine(Ljava/io/InputStream;)Ljava/lang/String;
    .locals 2

    .line 1
    new-instance p0, Ljava/io/ByteArrayOutputStream;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 4
    .line 5
    .line 6
    :cond_0
    invoke-virtual {p1}, Ljava/io/InputStream;->read()I

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v1, -0x1

    .line 11
    if-eq v0, v1, :cond_2

    .line 12
    .line 13
    const/16 v1, 0xa

    .line 14
    .line 15
    if-ne v0, v1, :cond_1

    .line 16
    .line 17
    sget-object p1, Lr00;->c:Ljava/nio/charset/Charset;

    .line 18
    .line 19
    invoke-virtual {p1}, Ljava/nio/charset/Charset;->name()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object p1

    .line 23
    invoke-virtual {p0, p1}, Ljava/io/ByteArrayOutputStream;->toString(Ljava/lang/String;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p0

    .line 27
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    const/4 p1, 0x1

    .line 31
    new-array p1, p1, [C

    .line 32
    .line 33
    const/16 v0, 0xd

    .line 34
    .line 35
    const/4 v1, 0x0

    .line 36
    aput-char v0, p1, v1

    .line 37
    .line 38
    invoke-static {p0, p1}, Lrq2;->T(Ljava/lang/String;[C)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_1
    invoke-virtual {p0, v0}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 44
    .line 45
    .line 46
    invoke-virtual {p0}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    const/high16 v1, 0x10000

    .line 51
    .line 52
    if-le v0, v1, :cond_0

    .line 53
    .line 54
    const-string p0, "The handshake response is too large."

    .line 55
    .line 56
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 57
    .line 58
    .line 59
    const/4 p0, 0x0

    .line 60
    return-object p0

    .line 61
    :cond_2
    new-instance p0, Ljava/io/EOFException;

    .line 62
    .line 63
    const-string p1, "The connection closed during the handshake."

    .line 64
    .line 65
    invoke-direct {p0, p1}, Ljava/io/EOFException;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    throw p0
.end method

.method private final readPayloadLength(ILjava/io/DataInputStream;)Ljava/lang/Long;
    .locals 7

    .line 1
    const/16 v0, 0x7f

    .line 2
    .line 3
    const/16 v1, 0x7e

    .line 4
    .line 5
    if-eq p1, v1, :cond_1

    .line 6
    .line 7
    if-eq p1, v0, :cond_0

    .line 8
    .line 9
    int-to-long v2, p1

    .line 10
    goto :goto_0

    .line 11
    :cond_0
    invoke-virtual {p2}, Ljava/io/DataInputStream;->readLong()J

    .line 12
    .line 13
    .line 14
    move-result-wide v2

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    invoke-virtual {p2}, Ljava/io/DataInputStream;->readUnsignedShort()I

    .line 17
    .line 18
    .line 19
    move-result p2

    .line 20
    int-to-long v2, p2

    .line 21
    :goto_0
    const-wide/16 v4, 0x0

    .line 22
    .line 23
    cmp-long p2, v2, v4

    .line 24
    .line 25
    const/4 v4, 0x0

    .line 26
    if-gez p2, :cond_2

    .line 27
    .line 28
    const-string p1, "The peer sent a frame with a negative length."

    .line 29
    .line 30
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    return-object v4

    .line 34
    :cond_2
    if-ne p1, v1, :cond_3

    .line 35
    .line 36
    const-wide/16 v5, 0x7e

    .line 37
    .line 38
    cmp-long p2, v2, v5

    .line 39
    .line 40
    if-ltz p2, :cond_4

    .line 41
    .line 42
    :cond_3
    if-ne p1, v0, :cond_5

    .line 43
    .line 44
    const-wide/32 p1, 0xffff

    .line 45
    .line 46
    .line 47
    cmp-long p1, v2, p1

    .line 48
    .line 49
    if-gtz p1, :cond_5

    .line 50
    .line 51
    :cond_4
    const-string p1, "The peer did not use the minimal payload length encoding."

    .line 52
    .line 53
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->protocolError(Ljava/lang/String;)V

    .line 54
    .line 55
    .line 56
    return-object v4

    .line 57
    :cond_5
    const-wide/32 p1, 0x1000000

    .line 58
    .line 59
    .line 60
    cmp-long p1, v2, p1

    .line 61
    .line 62
    if-lez p1, :cond_6

    .line 63
    .line 64
    const-string p1, "The peer sent a frame larger than 16777216 bytes."

    .line 65
    .line 66
    const/16 p2, 0x3f1

    .line 67
    .line 68
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->fail(Ljava/lang/String;I)V

    .line 69
    .line 70
    .line 71
    return-object v4

    .line 72
    :cond_6
    invoke-static {v2, v3}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 73
    .line 74
    .line 75
    move-result-object p0

    .line 76
    return-object p0
.end method

.method private final register(Ljava/net/Socket;)Ljava/net/Socket;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/net/Socket;",
            ">(TT;)TT;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z

    .line 13
    .line 14
    if-nez v1, :cond_0

    .line 15
    .line 16
    iput-object p1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->socket:Ljava/net/Socket;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    goto :goto_0

    .line 20
    :cond_0
    const/4 v1, 0x1

    .line 21
    :goto_0
    monitor-exit v0

    .line 22
    if-nez v1, :cond_1

    .line 23
    .line 24
    return-object p1

    .line 25
    :cond_1
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeQuietly(Ljava/net/Socket;)V

    .line 26
    .line 27
    .line 28
    const-string p0, "The socket was closed before the connection was established."

    .line 29
    .line 30
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 31
    .line 32
    .line 33
    const/4 p0, 0x0

    .line 34
    return-object p0

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    monitor-exit v0

    .line 37
    throw p0
.end method

.method private final run()V
    .locals 6

    .line 1
    :try_start_0
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->url:Ljava/lang/String;

    .line 4
    .line 5
    invoke-virtual {v0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->parseUrl(Ljava/lang/String;)Ljava/net/URI;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->checkCleartextPermitted(Ljava/net/URI;)V

    .line 10
    .line 11
    .line 12
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->openSocket(Ljava/net/URI;)Ljava/net/Socket;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    iget-object v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 17
    .line 18
    monitor-enter v2
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 19
    :try_start_1
    new-instance v3, Ljava/io/DataInputStream;

    .line 20
    .line 21
    new-instance v4, Ljava/io/BufferedInputStream;

    .line 22
    .line 23
    invoke-virtual {v1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    invoke-direct {v4, v5}, Ljava/io/BufferedInputStream;-><init>(Ljava/io/InputStream;)V

    .line 28
    .line 29
    .line 30
    invoke-direct {v3, v4}, Ljava/io/DataInputStream;-><init>(Ljava/io/InputStream;)V

    .line 31
    .line 32
    .line 33
    iput-object v3, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->input:Ljava/io/DataInputStream;

    .line 34
    .line 35
    invoke-virtual {v1}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    iput-object v3, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->output:Ljava/io/OutputStream;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 40
    .line 41
    :try_start_2
    monitor-exit v2

    .line 42
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->handshake(Ljava/net/URI;)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    const/4 v2, 0x0

    .line 47
    invoke-virtual {v1, v2}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 48
    .line 49
    .line 50
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 51
    .line 52
    monitor-enter v1
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_1

    .line 53
    :try_start_3
    iget-object v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 54
    .line 55
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 56
    .line 57
    .line 58
    move-result v2

    .line 59
    if-nez v2, :cond_1

    .line 60
    .line 61
    iget-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z

    .line 62
    .line 63
    if-nez v2, :cond_1

    .line 64
    .line 65
    const/4 v2, 0x1

    .line 66
    iput-boolean v2, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->opened:Z
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 67
    .line 68
    :try_start_4
    monitor-exit v1
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_1

    .line 69
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 70
    .line 71
    const-string v2, ""

    .line 72
    .line 73
    invoke-virtual {v1, v0, v2}, Lcom/swmansion/worklets/networking/WebSocketListener;->onOpen(Ljava/lang/String;Ljava/lang/String;)V

    .line 74
    .line 75
    .line 76
    :try_start_5
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readFrames()V
    :try_end_5
    .catch Ljava/io/IOException; {:try_start_5 .. :try_end_5} :catch_0

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    :catch_0
    move-exception v0

    .line 81
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 82
    .line 83
    .line 84
    move-result-object v1

    .line 85
    if-nez v1, :cond_0

    .line 86
    .line 87
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 92
    .line 93
    .line 94
    move-result-object v1

    .line 95
    :cond_0
    invoke-direct {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 96
    .line 97
    .line 98
    return-void

    .line 99
    :cond_1
    :try_start_6
    monitor-exit v1

    .line 100
    return-void

    .line 101
    :catchall_0
    move-exception v0

    .line 102
    monitor-exit v1

    .line 103
    throw v0

    .line 104
    :catchall_1
    move-exception v0

    .line 105
    monitor-exit v2

    .line 106
    throw v0
    :try_end_6
    .catch Ljava/lang/Exception; {:try_start_6 .. :try_end_6} :catch_1

    .line 107
    :catch_1
    move-exception v0

    .line 108
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    if-nez v1, :cond_2

    .line 113
    .line 114
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 115
    .line 116
    .line 117
    move-result-object v0

    .line 118
    invoke-virtual {v0}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 119
    .line 120
    .line 121
    move-result-object v1

    .line 122
    :cond_2
    invoke-direct {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 123
    .line 124
    .line 125
    return-void
.end method

.method private final scheduleForcedClose()V
    .locals 4

    .line 1
    sget-object v0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->FORCED_CLOSE_TIMER:Ljava/util/concurrent/ScheduledExecutorService;

    .line 2
    .line 3
    new-instance v1, Lcc3;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v1, p0, v2}, Lcc3;-><init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;B)V

    .line 7
    .line 8
    .line 9
    const-wide/32 v2, 0xea60

    .line 10
    .line 11
    .line 12
    sget-object p0, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 13
    .line 14
    invoke-interface {v0, v1, v2, v3, p0}, Ljava/util/concurrent/ScheduledExecutorService;->schedule(Ljava/lang/Runnable;JLjava/util/concurrent/TimeUnit;)Ljava/util/concurrent/ScheduledFuture;

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method private static final scheduleForcedClose$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;)V
    .locals 1

    .line 1
    const-string v0, "The peer did not complete the closing handshake."

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method private final selectProxy(Ljava/net/URI;I)Ljava/net/Proxy;
    .locals 8

    .line 1
    invoke-static {}, Ljava/net/ProxySelector;->getDefault()Ljava/net/ProxySelector;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-nez p0, :cond_0

    .line 6
    .line 7
    sget-object p0, Ljava/net/Proxy;->NO_PROXY:Ljava/net/Proxy;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    return-object p0

    .line 13
    :cond_0
    new-instance v0, Ljava/net/URI;

    .line 14
    .line 15
    sget-object v1, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->Companion:Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;

    .line 16
    .line 17
    move-object v2, v1

    .line 18
    invoke-virtual {v2, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->httpScheme(Ljava/net/URI;)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v1

    .line 22
    invoke-virtual {v2, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$Companion;->hostOf(Ljava/net/URI;)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v3

    .line 26
    const/4 v6, 0x0

    .line 27
    const/4 v7, 0x0

    .line 28
    const/4 v2, 0x0

    .line 29
    const/4 v5, 0x0

    .line 30
    move v4, p2

    .line 31
    invoke-direct/range {v0 .. v7}, Ljava/net/URI;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILjava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p0, v0}, Ljava/net/ProxySelector;->select(Ljava/net/URI;)Ljava/util/List;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    :cond_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 46
    .line 47
    .line 48
    move-result p1

    .line 49
    if-eqz p1, :cond_2

    .line 50
    .line 51
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 52
    .line 53
    .line 54
    move-result-object p1

    .line 55
    move-object p2, p1

    .line 56
    check-cast p2, Ljava/net/Proxy;

    .line 57
    .line 58
    invoke-virtual {p2}, Ljava/net/Proxy;->type()Ljava/net/Proxy$Type;

    .line 59
    .line 60
    .line 61
    move-result-object p2

    .line 62
    sget-object v0, Ljava/net/Proxy$Type;->DIRECT:Ljava/net/Proxy$Type;

    .line 63
    .line 64
    if-eq p2, v0, :cond_1

    .line 65
    .line 66
    goto :goto_0

    .line 67
    :cond_2
    const/4 p1, 0x0

    .line 68
    :goto_0
    check-cast p1, Ljava/net/Proxy;

    .line 69
    .line 70
    if-nez p1, :cond_3

    .line 71
    .line 72
    sget-object p0, Ljava/net/Proxy;->NO_PROXY:Ljava/net/Proxy;

    .line 73
    .line 74
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 75
    .line 76
    .line 77
    return-object p0

    .line 78
    :cond_3
    return-object p1
.end method

.method private final sendPong([B)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->pongPending:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    new-instance v0, Ldc3;

    .line 13
    .line 14
    const/4 v1, 0x1

    .line 15
    invoke-direct {v0, p0, p1, v1}, Ldc3;-><init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BB)V

    .line 16
    .line 17
    .line 18
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue(Lsy0;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final sendPong$lambda$0(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[B)Ln13;
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->pongPending:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-virtual {v0, v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->set(Z)V

    .line 5
    .line 6
    .line 7
    const/16 v0, 0xa

    .line 8
    .line 9
    invoke-direct {p0, v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writeFrame(I[B)V

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method private final settle(ILjava/lang/String;Z)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    if-nez v0, :cond_0

    .line 10
    .line 11
    return-void

    .line 12
    :cond_0
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 13
    .line 14
    monitor-enter v0

    .line 15
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->socket:Ljava/net/Socket;

    .line 16
    .line 17
    invoke-direct {p0, v1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeQuietly(Ljava/net/Socket;)V

    .line 18
    .line 19
    .line 20
    const/4 v1, 0x0

    .line 21
    iput-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->socket:Ljava/net/Socket;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    monitor-exit v0

    .line 24
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->writer:Ljava/util/concurrent/ExecutorService;

    .line 25
    .line 26
    invoke-interface {v0}, Ljava/util/concurrent/ExecutorService;->shutdown()V

    .line 27
    .line 28
    .line 29
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->onSettled:Lsy0;

    .line 30
    .line 31
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    iget-object p0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->listener:Lcom/swmansion/worklets/networking/WebSocketListener;

    .line 35
    .line 36
    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/worklets/networking/WebSocketListener;->onClose(ILjava/lang/String;Z)V

    .line 37
    .line 38
    .line 39
    return-void

    .line 40
    :catchall_0
    move-exception p0

    .line 41
    monitor-exit v0

    .line 42
    throw p0
.end method

.method private final tunnelThroughProxy(Ljava/net/Socket;Ljava/lang/String;I)V
    .locals 2

    .line 1
    const/16 v0, 0x3a

    .line 2
    .line 3
    invoke-static {p2, v0}, Lrq2;->q(Ljava/lang/CharSequence;C)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    new-instance v0, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v1, "["

    .line 12
    .line 13
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string p2, "]:"

    .line 20
    .line 21
    :goto_0
    invoke-virtual {v0, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v0, p3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    goto :goto_1

    .line 32
    :cond_0
    new-instance v0, Ljava/lang/StringBuilder;

    .line 33
    .line 34
    invoke-direct {v0, p2}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 35
    .line 36
    .line 37
    const-string p2, ":"

    .line 38
    .line 39
    goto :goto_0

    .line 40
    :goto_1
    const-string p3, " HTTP/1.1\r\nHost: "

    .line 41
    .line 42
    const-string v0, "\r\n\r\n"

    .line 43
    .line 44
    const-string v1, "CONNECT "

    .line 45
    .line 46
    invoke-static {v1, p2, p3, p2, v0}, Les2;->k(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p2

    .line 50
    invoke-virtual {p1}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 51
    .line 52
    .line 53
    move-result-object p3

    .line 54
    sget-object v0, Lr00;->c:Ljava/nio/charset/Charset;

    .line 55
    .line 56
    invoke-virtual {p2, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 57
    .line 58
    .line 59
    move-result-object p2

    .line 60
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    invoke-virtual {p3, p2}, Ljava/io/OutputStream;->write([B)V

    .line 64
    .line 65
    .line 66
    invoke-virtual {p1}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 67
    .line 68
    .line 69
    move-result-object p2

    .line 70
    invoke-virtual {p2}, Ljava/io/OutputStream;->flush()V

    .line 71
    .line 72
    .line 73
    new-instance p2, Ljava/io/DataInputStream;

    .line 74
    .line 75
    invoke-virtual {p1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 76
    .line 77
    .line 78
    move-result-object p1

    .line 79
    invoke-direct {p2, p1}, Ljava/io/DataInputStream;-><init>(Ljava/io/InputStream;)V

    .line 80
    .line 81
    .line 82
    invoke-direct {p0, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->readHttpResponse(Ljava/io/DataInputStream;)Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;

    .line 83
    .line 84
    .line 85
    move-result-object p0

    .line 86
    invoke-virtual {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->getStatusCode()I

    .line 87
    .line 88
    .line 89
    move-result p1

    .line 90
    const/16 p2, 0xc8

    .line 91
    .line 92
    if-ne p1, p2, :cond_1

    .line 93
    .line 94
    return-void

    .line 95
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket$HttpResponse;->getStatusLine()Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    const-string p1, "The proxy refused the tunnel: "

    .line 100
    .line 101
    invoke-static {p1, p0}, Lo50;->o(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 102
    .line 103
    .line 104
    move-result-object p0

    .line 105
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 106
    .line 107
    .line 108
    return-void
.end method

.method private final writeFrame(I[B)V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->output:Ljava/io/OutputStream;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 5
    .line 6
    monitor-exit v0

    .line 7
    if-eqz v1, :cond_4

    .line 8
    .line 9
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 10
    .line 11
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 12
    .line 13
    .line 14
    or-int/lit16 p1, p1, 0x80

    .line 15
    .line 16
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 17
    .line 18
    .line 19
    array-length p1, p2

    .line 20
    const/16 v2, 0x7d

    .line 21
    .line 22
    const/4 v3, 0x0

    .line 23
    if-gt p1, v2, :cond_0

    .line 24
    .line 25
    array-length p1, p2

    .line 26
    or-int/lit16 p1, p1, 0x80

    .line 27
    .line 28
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 29
    .line 30
    .line 31
    goto :goto_1

    .line 32
    :cond_0
    array-length p1, p2

    .line 33
    const v2, 0xffff

    .line 34
    .line 35
    .line 36
    if-gt p1, v2, :cond_1

    .line 37
    .line 38
    const/16 p1, 0xfe

    .line 39
    .line 40
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 41
    .line 42
    .line 43
    array-length p1, p2

    .line 44
    ushr-int/lit8 p1, p1, 0x8

    .line 45
    .line 46
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 47
    .line 48
    .line 49
    array-length p1, p2

    .line 50
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 51
    .line 52
    .line 53
    goto :goto_1

    .line 54
    :cond_1
    const/16 p1, 0xff

    .line 55
    .line 56
    invoke-virtual {v0, p1}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 57
    .line 58
    .line 59
    const/16 p1, 0x38

    .line 60
    .line 61
    const/4 v2, -0x8

    .line 62
    invoke-static {p1, v3, v2}, Lcw3;->b(III)I

    .line 63
    .line 64
    .line 65
    move-result v2

    .line 66
    if-gt v2, p1, :cond_2

    .line 67
    .line 68
    :goto_0
    array-length v4, p2

    .line 69
    int-to-long v4, v4

    .line 70
    ushr-long/2addr v4, p1

    .line 71
    long-to-int v4, v4

    .line 72
    invoke-virtual {v0, v4}, Ljava/io/ByteArrayOutputStream;->write(I)V

    .line 73
    .line 74
    .line 75
    if-eq p1, v2, :cond_2

    .line 76
    .line 77
    add-int/lit8 p1, p1, -0x8

    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_2
    :goto_1
    const/4 p1, 0x4

    .line 81
    new-array p1, p1, [B

    .line 82
    .line 83
    iget-object p0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->random:Ljava/security/SecureRandom;

    .line 84
    .line 85
    invoke-virtual {p0, p1}, Ljava/security/SecureRandom;->nextBytes([B)V

    .line 86
    .line 87
    .line 88
    invoke-virtual {v0, p1}, Ljava/io/OutputStream;->write([B)V

    .line 89
    .line 90
    .line 91
    array-length p0, p2

    .line 92
    new-array p0, p0, [B

    .line 93
    .line 94
    array-length v2, p2

    .line 95
    :goto_2
    if-ge v3, v2, :cond_3

    .line 96
    .line 97
    aget-byte v4, p2, v3

    .line 98
    .line 99
    rem-int/lit8 v5, v3, 0x4

    .line 100
    .line 101
    aget-byte v5, p1, v5

    .line 102
    .line 103
    xor-int/2addr v4, v5

    .line 104
    int-to-byte v4, v4

    .line 105
    aput-byte v4, p0, v3

    .line 106
    .line 107
    add-int/lit8 v3, v3, 0x1

    .line 108
    .line 109
    goto :goto_2

    .line 110
    :cond_3
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 111
    .line 112
    .line 113
    move-result-object p1

    .line 114
    invoke-virtual {v1, p1}, Ljava/io/OutputStream;->write([B)V

    .line 115
    .line 116
    .line 117
    invoke-virtual {v1, p0}, Ljava/io/OutputStream;->write([B)V

    .line 118
    .line 119
    .line 120
    invoke-virtual {v1}, Ljava/io/OutputStream;->flush()V

    .line 121
    .line 122
    .line 123
    return-void

    .line 124
    :cond_4
    const-string p0, "The socket is closed."

    .line 125
    .line 126
    invoke-static {p0}, Lkk;->r(Ljava/lang/String;)V

    .line 127
    .line 128
    .line 129
    return-void

    .line 130
    :catchall_0
    move-exception p0

    .line 131
    monitor-exit v0

    .line 132
    throw p0
.end method

.method private static final writer$lambda$0(Ljava/lang/Runnable;)Ljava/lang/Thread;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    const-string v1, "WorkletsWebSocketWriter"

    .line 4
    .line 5
    invoke-direct {v0, p0, v1}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method


# virtual methods
.method public final cancel()V
    .locals 1

    .line 1
    const-string v0, "The socket was cancelled."

    .line 2
    .line 3
    invoke-direct {p0, v0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public final close(ILjava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->lock:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    monitor-exit v0

    .line 12
    return-void

    .line 13
    :cond_0
    const/4 v1, 0x1

    .line 14
    :try_start_1
    iput-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closeSent:Z

    .line 15
    .line 16
    iget-boolean v1, p0, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->opened:Z
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 17
    .line 18
    monitor-exit v0

    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    const-string p1, "The socket was closed before the connection was established."

    .line 22
    .line 23
    invoke-direct {p0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->abort(Ljava/lang/String;)V

    .line 24
    .line 25
    .line 26
    return-void

    .line 27
    :cond_1
    const/16 v0, 0x3ed

    .line 28
    .line 29
    const/4 v1, 0x0

    .line 30
    if-ne p1, v0, :cond_2

    .line 31
    .line 32
    new-array p1, v1, [B

    .line 33
    .line 34
    goto :goto_0

    .line 35
    :cond_2
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 36
    .line 37
    invoke-virtual {p2, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 38
    .line 39
    .line 40
    move-result-object p2

    .line 41
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    .line 43
    .line 44
    invoke-direct {p0, p1, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->closePayload(I[B)[B

    .line 45
    .line 46
    .line 47
    move-result-object p1

    .line 48
    :goto_0
    new-instance p2, Ldc3;

    .line 49
    .line 50
    invoke-direct {p2, p0, p1, v1}, Ldc3;-><init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;[BB)V

    .line 51
    .line 52
    .line 53
    invoke-direct {p0, p2}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueue(Lsy0;)V

    .line 54
    .line 55
    .line 56
    invoke-direct {p0}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->scheduleForcedClose()V

    .line 57
    .line 58
    .line 59
    return-void

    .line 60
    :catchall_0
    move-exception p0

    .line 61
    monitor-exit v0

    .line 62
    throw p0
.end method

.method public final connect()V
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    new-instance v1, Lcc3;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lcc3;-><init>(Lcom/swmansion/worklets/networking/WorkletsWebSocket;B)V

    .line 7
    .line 8
    .line 9
    const-string p0, "WorkletsWebSocketReader"

    .line 10
    .line 11
    invoke-direct {v0, v1, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public final sendBinary([B)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    invoke-direct {p0, v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueueData(I[B)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final sendText([B)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    invoke-direct {p0, v0, p1}, Lcom/swmansion/worklets/networking/WorkletsWebSocket;->enqueueData(I[B)V

    .line 6
    .line 7
    .line 8
    return-void
.end method
