.class final Lcom/dsh/mobile/LoopbackTunnel$Pipe;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/LoopbackTunnel;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "Pipe"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/LoopbackTunnel$Pipe$WhenMappings;
    }
.end annotation


# instance fields
.field private volatile attempt:I

.field private cachedKey:Ljava/lang/String;

.field private capture:Ljava/io/ByteArrayOutputStream;

.field private captureTotal:I

.field private final closed:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private volatile currentIndex:I

.field private volatile direct:Ljava/net/Socket;

.field private volatile directPending:Z

.field private volatile egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

.field private final outLock:Ljava/lang/Object;

.field private output:Ljava/io/OutputStream;

.field private final pending:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "[B>;"
        }
    .end annotation
.end field

.field private volatile pendingBytes:I

.field private volatile receivedBytes:J

.field private final replay:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "[B>;"
        }
    .end annotation
.end field

.field private replayBytes:I

.field private replayEnabled:Z

.field private final socket:Ljava/net/Socket;

.field private final target:Lcom/dsh/mobile/LoopbackTunnel$Target;

.field final synthetic this$0:Lcom/dsh/mobile/LoopbackTunnel;

.field private volatile tunnelDead:Z

.field private volatile tunnelStarted:Z

.field private volatile webSocket:Ld93;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/LoopbackTunnel;Ljava/net/Socket;Lcom/dsh/mobile/LoopbackTunnel$Target;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 13
    .line 14
    iput-object p3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 15
    .line 16
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 17
    .line 18
    const/4 p2, 0x0

    .line 19
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 23
    .line 24
    new-instance p1, Ljava/lang/Object;

    .line 25
    .line 26
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->outLock:Ljava/lang/Object;

    .line 30
    .line 31
    new-instance p1, Ljava/util/ArrayList;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 37
    .line 38
    new-instance p1, Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 41
    .line 42
    .line 43
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 44
    .line 45
    const/4 p1, 0x1

    .line 46
    iput-boolean p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayEnabled:Z

    .line 47
    .line 48
    const/4 p1, -0x1

    .line 49
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->currentIndex:I

    .line 50
    .line 51
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->start$lambda$3(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final abandonDirect()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 10
    .line 11
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 12
    .line 13
    if-ne v0, v1, :cond_2

    .line 14
    .line 15
    iget-wide v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 16
    .line 17
    const-wide/16 v4, 0x0

    .line 18
    .line 19
    cmp-long v0, v2, v4

    .line 20
    .line 21
    if-gtz v0, :cond_2

    .line 22
    .line 23
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 24
    .line 25
    invoke-static {v0}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 30
    .line 31
    invoke-virtual {v2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPort()I

    .line 32
    .line 33
    .line 34
    move-result v2

    .line 35
    new-instance v3, Ljava/lang/StringBuilder;

    .line 36
    .line 37
    const-string v6, "\u7aef\u53e3 "

    .line 38
    .line 39
    invoke-direct {v3, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 40
    .line 41
    .line 42
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 43
    .line 44
    .line 45
    const-string v2, " \u76f4\u8fde 1200ms \u6ca1\u56de\u4e00\u4e2a\u5b57\uff0c\u6539\u8d70\u7ba1\u9053"

    .line 46
    .line 47
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 48
    .line 49
    .line 50
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-static {v0, v2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 55
    .line 56
    .line 57
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 58
    .line 59
    monitor-enter v0

    .line 60
    :try_start_0
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 61
    .line 62
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 63
    .line 64
    .line 65
    move-result v2

    .line 66
    if-nez v2, :cond_1

    .line 67
    .line 68
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 69
    .line 70
    if-ne v2, v1, :cond_1

    .line 71
    .line 72
    iget-wide v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 73
    .line 74
    cmp-long v1, v1, v4

    .line 75
    .line 76
    if-gtz v1, :cond_1

    .line 77
    .line 78
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 79
    .line 80
    invoke-interface {v1}, Ljava/util/Collection;->isEmpty()Z

    .line 81
    .line 82
    .line 83
    move-result v1

    .line 84
    const/4 v2, 0x0

    .line 85
    if-nez v1, :cond_0

    .line 86
    .line 87
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 88
    .line 89
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 90
    .line 91
    invoke-virtual {v1, v2, v3}, Ljava/util/ArrayList;->addAll(ILjava/util/Collection;)Z

    .line 92
    .line 93
    .line 94
    iget v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 95
    .line 96
    iget v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 97
    .line 98
    add-int/2addr v1, v3

    .line 99
    iput v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 100
    .line 101
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 102
    .line 103
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 104
    .line 105
    .line 106
    iput v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 107
    .line 108
    const/4 v1, 0x0

    .line 109
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 110
    .line 111
    monitor-exit v0

    .line 112
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 113
    .line 114
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 115
    .line 116
    invoke-virtual {v0, v1}, Lcom/dsh/mobile/LoopbackTunnel$Target;->setPreferredEgress(Lcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 117
    .line 118
    .line 119
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closeDirect()V

    .line 120
    .line 121
    .line 122
    iput-boolean v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelDead:Z

    .line 123
    .line 124
    invoke-direct {p0, v2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V

    .line 125
    .line 126
    .line 127
    return-void

    .line 128
    :cond_1
    monitor-exit v0

    .line 129
    return-void

    .line 130
    :catchall_0
    move-exception p0

    .line 131
    monitor-exit v0

    .line 132
    throw p0

    .line 133
    :cond_2
    return-void
.end method

.method public static final synthetic access$claim(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Lcom/dsh/mobile/LoopbackTunnel$Egress;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->claim(Lcom/dsh/mobile/LoopbackTunnel$Egress;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$connect(Lcom/dsh/mobile/LoopbackTunnel$Pipe;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$fallBackToNext(Lcom/dsh/mobile/LoopbackTunnel$Pipe;ILjava/lang/String;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->fallBackToNext(ILjava/lang/String;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$getAttempt$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->attempt:I

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getClosed$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getWebSocket$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)Ld93;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$setWebSocket$p(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ld93;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$tunnelGone(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelGone()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$writeOut(Lcom/dsh/mobile/LoopbackTunnel$Pipe;[BLcom/dsh/mobile/LoopbackTunnel$Egress;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->writeOut([BLcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final armDirectBudget()V
    .locals 3

    .line 1
    new-instance v0, Ljava/lang/Thread;

    .line 2
    .line 3
    new-instance v1, Lcom/dsh/mobile/h;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lcom/dsh/mobile/h;-><init>(Lcom/dsh/mobile/LoopbackTunnel$Pipe;B)V

    .line 7
    .line 8
    .line 9
    const-string p0, "dsh-preview-direct-budget"

    .line 10
    .line 11
    invoke-direct {v0, v1, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    const/4 p0, 0x1

    .line 15
    invoke-virtual {v0, p0}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final armDirectBudget$lambda$0(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 2

    .line 1
    const-wide/16 v0, 0x4b0

    .line 2
    .line 3
    :try_start_0
    invoke-static {v0, v1}, Ljava/lang/Thread;->sleep(J)V
    :try_end_0
    .catch Ljava/lang/InterruptedException; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    .line 6
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->abandonDirect()V

    .line 7
    .line 8
    .line 9
    :catch_0
    return-void
.end method

.method private final authorize()[B
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 3
    .line 4
    invoke-virtual {v1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 5
    .line 6
    .line 7
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_4

    .line 8
    new-instance v2, Ljava/io/ByteArrayOutputStream;

    .line 9
    .line 10
    invoke-direct {v2}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 11
    .line 12
    .line 13
    const/16 v3, 0x1000

    .line 14
    .line 15
    new-array v3, v3, [B

    .line 16
    .line 17
    const/4 v4, 0x0

    .line 18
    :try_start_1
    iget-object v5, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 19
    .line 20
    const/16 v6, 0x1388

    .line 21
    .line 22
    invoke-virtual {v5, v6}, Ljava/net/Socket;->setSoTimeout(I)V

    .line 23
    .line 24
    .line 25
    :cond_0
    invoke-virtual {v2}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 26
    .line 27
    .line 28
    move-result v5

    .line 29
    const v6, 0x8000

    .line 30
    .line 31
    .line 32
    if-ge v5, v6, :cond_1

    .line 33
    .line 34
    invoke-virtual {v1, v3}, Ljava/io/InputStream;->read([B)I

    .line 35
    .line 36
    .line 37
    move-result v5

    .line 38
    if-ltz v5, :cond_1

    .line 39
    .line 40
    if-eqz v5, :cond_0

    .line 41
    .line 42
    invoke-virtual {v2, v3, v4, v5}, Ljava/io/ByteArrayOutputStream;->write([BII)V

    .line 43
    .line 44
    .line 45
    invoke-virtual {v2}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 46
    .line 47
    .line 48
    move-result-object v5

    .line 49
    invoke-virtual {v5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 50
    .line 51
    .line 52
    invoke-direct {p0, v5}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->headerEnd([B)I

    .line 53
    .line 54
    .line 55
    move-result v6

    .line 56
    if-ltz v6, :cond_0

    .line 57
    .line 58
    invoke-direct {p0, v5, v6}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->hasEntryCookie([BI)Z

    .line 59
    .line 60
    .line 61
    move-result v1
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 62
    if-eqz v1, :cond_1

    .line 63
    .line 64
    :try_start_2
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 65
    .line 66
    invoke-virtual {p0, v4}, Ljava/net/Socket;->setSoTimeout(I)V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 67
    .line 68
    .line 69
    :catch_0
    return-object v5

    .line 70
    :catch_1
    move-exception v1

    .line 71
    :try_start_3
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 72
    .line 73
    invoke-static {v2}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object v2

    .line 77
    invoke-virtual {v1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    new-instance v3, Ljava/lang/StringBuilder;

    .line 82
    .line 83
    invoke-direct {v3}, Ljava/lang/StringBuilder;-><init>()V

    .line 84
    .line 85
    .line 86
    const-string v5, "\u8bfb\u53d6\u5165\u53e3\u8bf7\u6c42\u5931\u8d25\uff1a"

    .line 87
    .line 88
    invoke-virtual {v3, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 89
    .line 90
    .line 91
    invoke-virtual {v3, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    invoke-static {v2, v1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 99
    .line 100
    .line 101
    :cond_1
    :try_start_4
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 102
    .line 103
    invoke-virtual {v1, v4}, Ljava/net/Socket;->setSoTimeout(I)V
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_2

    .line 104
    .line 105
    .line 106
    :catch_2
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->rejectUnauthorized()V

    .line 107
    .line 108
    .line 109
    return-object v0

    .line 110
    :catchall_0
    move-exception v0

    .line 111
    :try_start_5
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 112
    .line 113
    invoke-virtual {p0, v4}, Ljava/net/Socket;->setSoTimeout(I)V
    :try_end_5
    .catch Ljava/lang/Exception; {:try_start_5 .. :try_end_5} :catch_3

    .line 114
    .line 115
    .line 116
    :catch_3
    throw v0

    .line 117
    :catch_4
    return-object v0
.end method

.method public static synthetic b(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->armDirectBudget$lambda$0(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->start$lambda$2(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final captureResponse(Ljava/lang/String;[B)V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->capture:Ljava/io/ByteArrayOutputStream;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Ljava/io/ByteArrayOutputStream;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/io/ByteArrayOutputStream;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->capture:Ljava/io/ByteArrayOutputStream;

    .line 11
    .line 12
    :cond_0
    invoke-virtual {v0, p2}, Ljava/io/OutputStream;->write([B)V

    .line 13
    .line 14
    .line 15
    iget p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->captureTotal:I

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    const/4 v2, 0x0

    .line 19
    if-nez p2, :cond_2

    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 22
    .line 23
    .line 24
    move-result-object p2

    .line 25
    sget-object v3, Lcom/dsh/mobile/WebAssetCache;->INSTANCE:Lcom/dsh/mobile/WebAssetCache;

    .line 26
    .line 27
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    invoke-virtual {v3, p2}, Lcom/dsh/mobile/WebAssetCache;->responseHeadEnd([B)Ljava/lang/Integer;

    .line 31
    .line 32
    .line 33
    move-result-object v4

    .line 34
    if-eqz v4, :cond_3

    .line 35
    .line 36
    invoke-virtual {v4}, Ljava/lang/Integer;->intValue()I

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    new-instance v5, Ljava/lang/String;

    .line 41
    .line 42
    sget-object v6, Lr00;->c:Ljava/nio/charset/Charset;

    .line 43
    .line 44
    invoke-direct {v5, p2, v1, v4, v6}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v3, v5}, Lcom/dsh/mobile/WebAssetCache;->contentLength(Ljava/lang/String;)Ljava/lang/Integer;

    .line 48
    .line 49
    .line 50
    move-result-object p2

    .line 51
    if-nez p2, :cond_1

    .line 52
    .line 53
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->cachedKey:Ljava/lang/String;

    .line 54
    .line 55
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->capture:Ljava/io/ByteArrayOutputStream;

    .line 56
    .line 57
    return-void

    .line 58
    :cond_1
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 59
    .line 60
    .line 61
    move-result p2

    .line 62
    add-int/2addr p2, v4

    .line 63
    iput p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->captureTotal:I

    .line 64
    .line 65
    :cond_2
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->size()I

    .line 66
    .line 67
    .line 68
    move-result p2

    .line 69
    iget v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->captureTotal:I

    .line 70
    .line 71
    if-lt p2, v3, :cond_3

    .line 72
    .line 73
    invoke-virtual {v0}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    sget-object v0, Lcom/dsh/mobile/WebAssetCache;->INSTANCE:Lcom/dsh/mobile/WebAssetCache;

    .line 78
    .line 79
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 80
    .line 81
    invoke-static {v3}, Lcom/dsh/mobile/LoopbackTunnel;->access$getCacheDir$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/io/File;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 86
    .line 87
    .line 88
    iget v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->captureTotal:I

    .line 89
    .line 90
    invoke-static {p2, v1, v4}, Lbb;->m([BII)[B

    .line 91
    .line 92
    .line 93
    move-result-object p2

    .line 94
    invoke-virtual {v0, v3, p1, p2}, Lcom/dsh/mobile/WebAssetCache;->save(Ljava/io/File;Ljava/lang/String;[B)V

    .line 95
    .line 96
    .line 97
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->cachedKey:Ljava/lang/String;

    .line 98
    .line 99
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->capture:Ljava/io/ByteArrayOutputStream;

    .line 100
    .line 101
    :cond_3
    return-void
.end method

.method private final claim(Lcom/dsh/mobile/LoopbackTunnel$Egress;)Z
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    const/4 v2, 0x0

    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    :cond_0
    monitor-exit v0

    .line 18
    return v2

    .line 19
    :cond_1
    :try_start_1
    iput-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 20
    .line 21
    monitor-exit v0

    .line 22
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 23
    .line 24
    if-ne p1, v0, :cond_2

    .line 25
    .line 26
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closeTunnel()V

    .line 27
    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closeDirect()V

    .line 31
    .line 32
    .line 33
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->flushPending()V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x1

    .line 37
    return p0

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    monitor-exit v0

    .line 40
    throw p0
.end method

.method private final closeDirect()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    :try_start_0
    invoke-virtual {v0}, Ljava/net/Socket;->close()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    .line 10
    .line 11
    :catch_0
    :cond_0
    return-void
.end method

.method private final closeTunnel()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    :try_start_0
    check-cast v0, Ltb2;

    .line 9
    .line 10
    iget-object p0, v0, Ltb2;->b:Ljb2;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0}, Ljb2;->c()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 16
    .line 17
    .line 18
    :catch_0
    :cond_0
    return-void
.end method

.method private final connect(I)V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 10
    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 14
    .line 15
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 16
    .line 17
    if-eq v0, v1, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 20
    .line 21
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {v0}, Ljava/util/List;->size()I

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    const/4 v1, 0x1

    .line 30
    if-lt p1, v0, :cond_1

    .line 31
    .line 32
    iput-boolean v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelDead:Z

    .line 33
    .line 34
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 35
    .line 36
    if-nez p1, :cond_0

    .line 37
    .line 38
    iget-boolean p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 39
    .line 40
    if-nez p1, :cond_0

    .line 41
    .line 42
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 43
    .line 44
    .line 45
    :cond_0
    return-void

    .line 46
    :cond_1
    iget v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->attempt:I

    .line 47
    .line 48
    add-int/2addr v0, v1

    .line 49
    iput v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->attempt:I

    .line 50
    .line 51
    iget v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->attempt:I

    .line 52
    .line 53
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->currentIndex:I

    .line 54
    .line 55
    new-instance v2, Led2;

    .line 56
    .line 57
    invoke-direct {v2}, Led2;-><init>()V

    .line 58
    .line 59
    .line 60
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 61
    .line 62
    invoke-virtual {v3}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    invoke-interface {v3, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    check-cast v3, Ljava/lang/String;

    .line 71
    .line 72
    invoke-virtual {v2, v3}, Led2;->g(Ljava/lang/String;)V

    .line 73
    .line 74
    .line 75
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 76
    .line 77
    invoke-static {v3}, Lcom/dsh/mobile/LoopbackTunnel;->access$getHeaders$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/util/Map;

    .line 78
    .line 79
    .line 80
    move-result-object v3

    .line 81
    invoke-interface {v3}, Ljava/util/Map;->entrySet()Ljava/util/Set;

    .line 82
    .line 83
    .line 84
    move-result-object v3

    .line 85
    invoke-interface {v3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object v3

    .line 89
    :goto_0
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v4

    .line 93
    if-eqz v4, :cond_2

    .line 94
    .line 95
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v4

    .line 99
    check-cast v4, Ljava/util/Map$Entry;

    .line 100
    .line 101
    invoke-interface {v4}, Ljava/util/Map$Entry;->getKey()Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v5

    .line 105
    check-cast v5, Ljava/lang/String;

    .line 106
    .line 107
    invoke-interface {v4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 108
    .line 109
    .line 110
    move-result-object v4

    .line 111
    check-cast v4, Ljava/lang/String;

    .line 112
    .line 113
    invoke-virtual {v2, v5, v4}, Led2;->a(Ljava/lang/String;Ljava/lang/String;)V

    .line 114
    .line 115
    .line 116
    goto :goto_0

    .line 117
    :cond_2
    :try_start_0
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 118
    .line 119
    invoke-static {v3}, Lcom/dsh/mobile/LoopbackTunnel;->access$getClient$p(Lcom/dsh/mobile/LoopbackTunnel;)Loy1;

    .line 120
    .line 121
    .line 122
    move-result-object v3

    .line 123
    invoke-virtual {v2}, Led2;->b()Lgd2;

    .line 124
    .line 125
    .line 126
    move-result-object v2

    .line 127
    new-instance v4, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;

    .line 128
    .line 129
    iget-object v5, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 130
    .line 131
    invoke-direct {v4, v0, p0, v5, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe$connect$1;-><init>(ILcom/dsh/mobile/LoopbackTunnel$Pipe;Lcom/dsh/mobile/LoopbackTunnel;I)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v3, v2, v4}, Loy1;->b(Lgd2;Lf93;)Ltb2;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 135
    .line 136
    .line 137
    return-void

    .line 138
    :catch_0
    move-exception v0

    .line 139
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 140
    .line 141
    invoke-static {v2}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 142
    .line 143
    .line 144
    move-result-object v2

    .line 145
    invoke-virtual {v0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 146
    .line 147
    .line 148
    move-result-object v0

    .line 149
    new-instance v3, Ljava/lang/StringBuilder;

    .line 150
    .line 151
    const-string v4, "\u521b\u5efa WebSocket \u5931\u8d25\uff1a"

    .line 152
    .line 153
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 154
    .line 155
    .line 156
    invoke-virtual {v3, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 157
    .line 158
    .line 159
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 160
    .line 161
    .line 162
    move-result-object v0

    .line 163
    invoke-static {v2, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 164
    .line 165
    .line 166
    add-int/2addr p1, v1

    .line 167
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V

    .line 168
    .line 169
    .line 170
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ljava/net/Socket;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->openDirect$lambda$0(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ljava/net/Socket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final directFailed()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_2

    .line 11
    .line 12
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 13
    .line 14
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 15
    .line 16
    if-ne v0, v1, :cond_0

    .line 17
    .line 18
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 23
    .line 24
    if-nez v0, :cond_2

    .line 25
    .line 26
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelStarted:Z

    .line 27
    .line 28
    if-nez v0, :cond_1

    .line 29
    .line 30
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->startTunnel()V

    .line 31
    .line 32
    .line 33
    return-void

    .line 34
    :cond_1
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelDead:Z

    .line 35
    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 39
    .line 40
    .line 41
    :cond_2
    return-void
.end method

.method private final directReadLoop(Ljava/net/Socket;)V
    .locals 3

    .line 1
    const/16 v0, 0x4000

    .line 2
    .line 3
    new-array v0, v0, [B

    .line 4
    .line 5
    :try_start_0
    invoke-virtual {p1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 6
    .line 7
    .line 8
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 9
    goto :goto_0

    .line 10
    :catch_0
    const/4 p1, 0x0

    .line 11
    :goto_0
    if-nez p1, :cond_0

    .line 12
    .line 13
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directFailed()V

    .line 14
    .line 15
    .line 16
    return-void

    .line 17
    :cond_0
    :goto_1
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 18
    .line 19
    invoke-virtual {v1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    if-nez v1, :cond_1

    .line 24
    .line 25
    :try_start_1
    invoke-virtual {p1, v0}, Ljava/io/InputStream;->read([B)I

    .line 26
    .line 27
    .line 28
    move-result v1
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 29
    if-ltz v1, :cond_1

    .line 30
    .line 31
    if-eqz v1, :cond_0

    .line 32
    .line 33
    invoke-static {v0, v1}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    sget-object v2, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 38
    .line 39
    invoke-direct {p0, v1, v2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->writeOut([BLcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :catch_1
    :cond_1
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 44
    .line 45
    invoke-virtual {p1}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 46
    .line 47
    .line 48
    move-result p1

    .line 49
    if-nez p1, :cond_3

    .line 50
    .line 51
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 52
    .line 53
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 54
    .line 55
    if-ne p1, v0, :cond_2

    .line 56
    .line 57
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 58
    .line 59
    .line 60
    goto :goto_2

    .line 61
    :cond_2
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directFailed()V

    .line 62
    .line 63
    .line 64
    :cond_3
    :goto_2
    return-void
.end method

.method private final fallBackToNext(ILjava/lang/String;)Z
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    return v1

    .line 11
    :cond_0
    iget-wide v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 12
    .line 13
    const-wide/16 v4, 0x0

    .line 14
    .line 15
    cmp-long v0, v2, v4

    .line 16
    .line 17
    if-lez v0, :cond_1

    .line 18
    .line 19
    return v1

    .line 20
    :cond_1
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayEnabled:Z

    .line 21
    .line 22
    if-nez v0, :cond_2

    .line 23
    .line 24
    return v1

    .line 25
    :cond_2
    add-int/lit8 v0, p1, 0x1

    .line 26
    .line 27
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 28
    .line 29
    invoke-virtual {v2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 30
    .line 31
    .line 32
    move-result-object v2

    .line 33
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    if-lt v0, v2, :cond_3

    .line 38
    .line 39
    return v1

    .line 40
    :cond_3
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 41
    .line 42
    monitor-enter v2

    .line 43
    :try_start_0
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 44
    .line 45
    invoke-interface {v3}, Ljava/util/Collection;->isEmpty()Z

    .line 46
    .line 47
    .line 48
    move-result v3

    .line 49
    if-nez v3, :cond_4

    .line 50
    .line 51
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 52
    .line 53
    iget-object v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 54
    .line 55
    invoke-virtual {v3, v1, v4}, Ljava/util/ArrayList;->addAll(ILjava/util/Collection;)Z

    .line 56
    .line 57
    .line 58
    iget v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 59
    .line 60
    iget v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 61
    .line 62
    add-int/2addr v3, v4

    .line 63
    iput v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 64
    .line 65
    :cond_4
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 66
    .line 67
    invoke-virtual {v3}, Ljava/util/ArrayList;->clear()V

    .line 68
    .line 69
    .line 70
    iput v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 71
    .line 72
    const/4 v1, 0x0

    .line 73
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 74
    .line 75
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 76
    .line 77
    monitor-exit v2

    .line 78
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 79
    .line 80
    invoke-static {v1}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 85
    .line 86
    invoke-virtual {v2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPort()I

    .line 87
    .line 88
    .line 89
    move-result v2

    .line 90
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 91
    .line 92
    invoke-virtual {v3}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 93
    .line 94
    .line 95
    move-result-object v3

    .line 96
    invoke-interface {v3, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object p1

    .line 100
    new-instance v3, Ljava/lang/StringBuilder;

    .line 101
    .line 102
    const-string v4, "\u7aef\u53e3 "

    .line 103
    .line 104
    invoke-direct {v3, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    const-string v2, " \u7684\u5019\u9009 "

    .line 111
    .line 112
    invoke-virtual {v3, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    const-string p1, " \u63e1\u624b\u540e\u96f6\u5b57\u8282\u65ad\u5f00\uff08"

    .line 119
    .line 120
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    invoke-virtual {v3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 124
    .line 125
    .line 126
    const-string p1, "\uff09\uff0c\u6539\u8bd5\u4e0b\u4e00\u4e2a\u5019\u9009"

    .line 127
    .line 128
    invoke-virtual {v3, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 129
    .line 130
    .line 131
    invoke-virtual {v3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    invoke-static {v1, p1}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 136
    .line 137
    .line 138
    invoke-direct {p0, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V

    .line 139
    .line 140
    .line 141
    const/4 p0, 0x1

    .line 142
    return p0

    .line 143
    :catchall_0
    move-exception p0

    .line 144
    monitor-exit v2

    .line 145
    throw p0
.end method

.method private final flushPending()V
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    new-instance v1, Ljava/util/ArrayList;

    .line 5
    .line 6
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 7
    .line 8
    invoke-direct {v1, v2}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 9
    .line 10
    .line 11
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 12
    .line 13
    invoke-virtual {v2}, Ljava/util/ArrayList;->clear()V

    .line 14
    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    iput v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 18
    .line 19
    monitor-exit v0

    .line 20
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    :cond_0
    if-ge v2, v0, :cond_1

    .line 25
    .line 26
    invoke-virtual {v1, v2}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v3

    .line 30
    add-int/lit8 v2, v2, 0x1

    .line 31
    .line 32
    check-cast v3, [B

    .line 33
    .line 34
    iget-object v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 35
    .line 36
    invoke-virtual {v4}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 37
    .line 38
    .line 39
    move-result v4

    .line 40
    if-nez v4, :cond_1

    .line 41
    .line 42
    invoke-direct {p0, v3}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->route([B)Z

    .line 43
    .line 44
    .line 45
    move-result v3

    .line 46
    if-nez v3, :cond_0

    .line 47
    .line 48
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 49
    .line 50
    .line 51
    :cond_1
    return-void

    .line 52
    :catchall_0
    move-exception p0

    .line 53
    monitor-exit v0

    .line 54
    throw p0
.end method

.method private final forward([B)V
    .locals 8

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_4

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 10
    .line 11
    if-nez v0, :cond_1

    .line 12
    .line 13
    iget v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 14
    .line 15
    array-length v1, p1

    .line 16
    add-int/2addr v0, v1

    .line 17
    const/high16 v1, 0x100000

    .line 18
    .line 19
    if-le v0, v1, :cond_0

    .line 20
    .line 21
    iget-object p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 22
    .line 23
    invoke-static {p1}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    const-string v0, "\u63e1\u624b\u524d\u79ef\u538b\u8d85\u8fc7\u4e0a\u9650\uff0c\u653e\u5f03\u8fd9\u6761\u8fde\u63a5"

    .line 28
    .line 29
    invoke-static {p1, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 37
    .line 38
    monitor-enter v0

    .line 39
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 40
    .line 41
    invoke-virtual {v1, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    iget v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I

    .line 45
    .line 46
    array-length p1, p1

    .line 47
    add-int/2addr v1, p1

    .line 48
    iput v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pendingBytes:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 49
    .line 50
    monitor-exit v0

    .line 51
    return-void

    .line 52
    :catchall_0
    move-exception p0

    .line 53
    monitor-exit v0

    .line 54
    throw p0

    .line 55
    :cond_1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 56
    .line 57
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 58
    .line 59
    if-ne v0, v1, :cond_3

    .line 60
    .line 61
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 62
    .line 63
    if-eqz v0, :cond_3

    .line 64
    .line 65
    const-wide/16 v1, 0x0

    .line 66
    .line 67
    :goto_0
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 68
    .line 69
    invoke-virtual {v3}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 70
    .line 71
    .line 72
    move-result v3

    .line 73
    if-nez v3, :cond_2

    .line 74
    .line 75
    move-object v3, v0

    .line 76
    check-cast v3, Ltb2;

    .line 77
    .line 78
    monitor-enter v3

    .line 79
    :try_start_1
    iget-wide v4, v3, Ltb2;->k:J
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_1

    .line 80
    .line 81
    monitor-exit v3

    .line 82
    const-wide/32 v6, 0x400000

    .line 83
    .line 84
    .line 85
    cmp-long v3, v4, v6

    .line 86
    .line 87
    if-lez v3, :cond_2

    .line 88
    .line 89
    const-wide/16 v3, 0x7530

    .line 90
    .line 91
    cmp-long v3, v1, v3

    .line 92
    .line 93
    if-gez v3, :cond_2

    .line 94
    .line 95
    const-wide/16 v3, 0xa

    .line 96
    .line 97
    :try_start_2
    invoke-static {v3, v4}, Ljava/lang/Thread;->sleep(J)V
    :try_end_2
    .catch Ljava/lang/InterruptedException; {:try_start_2 .. :try_end_2} :catch_0

    .line 98
    .line 99
    .line 100
    add-long/2addr v1, v3

    .line 101
    goto :goto_0

    .line 102
    :goto_1
    :try_start_3
    monitor-exit v3
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 103
    throw p0

    .line 104
    :catchall_1
    move-exception p0

    .line 105
    goto :goto_1

    .line 106
    :catch_0
    :cond_2
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 107
    .line 108
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 109
    .line 110
    .line 111
    move-result v0

    .line 112
    if-nez v0, :cond_4

    .line 113
    .line 114
    :cond_3
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->route([B)Z

    .line 115
    .line 116
    .line 117
    move-result p1

    .line 118
    if-nez p1, :cond_4

    .line 119
    .line 120
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 121
    .line 122
    .line 123
    :cond_4
    return-void
.end method

.method private final hasEntryCookie([BI)Z
    .locals 7

    .line 1
    new-instance v0, Ljava/lang/String;

    .line 2
    .line 3
    sget-object v1, Lr00;->c:Ljava/nio/charset/Charset;

    .line 4
    .line 5
    const/4 v2, 0x0

    .line 6
    invoke-direct {v0, p1, v2, p2, v1}, Ljava/lang/String;-><init>([BIILjava/nio/charset/Charset;)V

    .line 7
    .line 8
    .line 9
    const-string p1, "\r\n"

    .line 10
    .line 11
    filled-new-array {p1}, [Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    const/4 p2, 0x6

    .line 16
    invoke-static {v0, p1, p2}, Lrq2;->K(Ljava/lang/CharSequence;[Ljava/lang/String;I)Ljava/util/List;

    .line 17
    .line 18
    .line 19
    move-result-object p1

    .line 20
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    :cond_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 25
    .line 26
    .line 27
    move-result v0

    .line 28
    if-eqz v0, :cond_3

    .line 29
    .line 30
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 31
    .line 32
    .line 33
    move-result-object v0

    .line 34
    check-cast v0, Ljava/lang/String;

    .line 35
    .line 36
    const-string v1, "Cookie:"

    .line 37
    .line 38
    const/4 v3, 0x1

    .line 39
    invoke-static {v0, v1, v3}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_0

    .line 44
    .line 45
    const/16 v1, 0x3a

    .line 46
    .line 47
    invoke-static {v0, v1, v2, p2}, Lrq2;->u(Ljava/lang/CharSequence;CII)I

    .line 48
    .line 49
    .line 50
    move-result v1

    .line 51
    const/4 v4, -0x1

    .line 52
    if-eq v1, v4, :cond_1

    .line 53
    .line 54
    add-int/lit8 v1, v1, 0x1

    .line 55
    .line 56
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    invoke-virtual {v0, v1, v4}, Ljava/lang/String;->substring(II)Ljava/lang/String;

    .line 61
    .line 62
    .line 63
    move-result-object v0

    .line 64
    :cond_1
    new-array v1, v3, [C

    .line 65
    .line 66
    const/16 v4, 0x3b

    .line 67
    .line 68
    aput-char v4, v1, v2

    .line 69
    .line 70
    invoke-static {v0, v1, p2}, Lrq2;->L(Ljava/lang/String;[CI)Ljava/util/List;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 75
    .line 76
    .line 77
    move-result-object v0

    .line 78
    :cond_2
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 79
    .line 80
    .line 81
    move-result v1

    .line 82
    if-eqz v1, :cond_0

    .line 83
    .line 84
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    move-result-object v1

    .line 88
    check-cast v1, Ljava/lang/String;

    .line 89
    .line 90
    invoke-static {v1}, Lrq2;->R(Ljava/lang/CharSequence;)Ljava/lang/CharSequence;

    .line 91
    .line 92
    .line 93
    move-result-object v1

    .line 94
    invoke-virtual {v1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    iget-object v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 99
    .line 100
    invoke-static {v4}, Lcom/dsh/mobile/LoopbackTunnel;->access$getToken$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 101
    .line 102
    .line 103
    move-result-object v4

    .line 104
    new-instance v5, Ljava/lang/StringBuilder;

    .line 105
    .line 106
    const-string v6, "dsh_tunnel="

    .line 107
    .line 108
    invoke-direct {v5, v6}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v5, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 112
    .line 113
    .line 114
    invoke-virtual {v5}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 115
    .line 116
    .line 117
    move-result-object v4

    .line 118
    invoke-static {v1, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 119
    .line 120
    .line 121
    move-result v1

    .line 122
    if-eqz v1, :cond_2

    .line 123
    .line 124
    return v3

    .line 125
    :cond_3
    return v2
.end method

.method private final headerEnd([B)I
    .locals 4

    .line 1
    array-length p0, p1

    .line 2
    add-int/lit8 p0, p0, -0x4

    .line 3
    .line 4
    if-ltz p0, :cond_1

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    :goto_0
    aget-byte v1, p1, v0

    .line 8
    .line 9
    const/16 v2, 0xd

    .line 10
    .line 11
    if-ne v1, v2, :cond_0

    .line 12
    .line 13
    add-int/lit8 v1, v0, 0x1

    .line 14
    .line 15
    aget-byte v1, p1, v1

    .line 16
    .line 17
    const/16 v3, 0xa

    .line 18
    .line 19
    if-ne v1, v3, :cond_0

    .line 20
    .line 21
    add-int/lit8 v1, v0, 0x2

    .line 22
    .line 23
    aget-byte v1, p1, v1

    .line 24
    .line 25
    if-ne v1, v2, :cond_0

    .line 26
    .line 27
    add-int/lit8 v1, v0, 0x3

    .line 28
    .line 29
    aget-byte v1, p1, v1

    .line 30
    .line 31
    if-ne v1, v3, :cond_0

    .line 32
    .line 33
    add-int/lit8 v0, v0, 0x4

    .line 34
    .line 35
    return v0

    .line 36
    :cond_0
    if-eq v0, p0, :cond_1

    .line 37
    .line 38
    add-int/lit8 v0, v0, 0x1

    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    const/4 p0, -0x1

    .line 42
    return p0
.end method

.method private final openDirect()V
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getHost()Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    new-instance v1, Ljava/net/Socket;

    .line 11
    .line 12
    invoke-direct {v1}, Ljava/net/Socket;-><init>()V

    .line 13
    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    :try_start_0
    new-instance v4, Ljava/net/InetSocketAddress;

    .line 18
    .line 19
    iget-object v5, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 20
    .line 21
    invoke-virtual {v5}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPort()I

    .line 22
    .line 23
    .line 24
    move-result v5

    .line 25
    invoke-direct {v4, v0, v5}, Ljava/net/InetSocketAddress;-><init>(Ljava/lang/String;I)V

    .line 26
    .line 27
    .line 28
    const/16 v5, 0x4b0

    .line 29
    .line 30
    invoke-virtual {v1, v4, v5}, Ljava/net/Socket;->connect(Ljava/net/SocketAddress;I)V

    .line 31
    .line 32
    .line 33
    const/4 v4, 0x1

    .line 34
    invoke-virtual {v1, v4}, Ljava/net/Socket;->setTcpNoDelay(Z)V

    .line 35
    .line 36
    .line 37
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 38
    .line 39
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 40
    .line 41
    invoke-direct {p0, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->claim(Lcom/dsh/mobile/LoopbackTunnel$Egress;)Z

    .line 42
    .line 43
    .line 44
    move-result v0

    .line 45
    if-nez v0, :cond_1

    .line 46
    .line 47
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 48
    .line 49
    iput-boolean v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 50
    .line 51
    :try_start_1
    invoke-virtual {v1}, Ljava/net/Socket;->close()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 52
    .line 53
    .line 54
    :catch_0
    return-void

    .line 55
    :cond_1
    iput-boolean v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 56
    .line 57
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->armDirectBudget()V

    .line 58
    .line 59
    .line 60
    new-instance v0, Ljava/lang/Thread;

    .line 61
    .line 62
    new-instance v2, Lcom/dsh/mobile/a;

    .line 63
    .line 64
    const/4 v3, 0x4

    .line 65
    invoke-direct {v2, p0, v1, v3}, Lcom/dsh/mobile/a;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 66
    .line 67
    .line 68
    const-string p0, "dsh-preview-direct"

    .line 69
    .line 70
    invoke-direct {v0, v2, p0}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {v0, v4}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 74
    .line 75
    .line 76
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 77
    .line 78
    .line 79
    return-void

    .line 80
    :catch_1
    move-exception v4

    .line 81
    iget-object v5, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 82
    .line 83
    invoke-static {v5}, Lcom/dsh/mobile/LoopbackTunnel;->access$getTag$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/lang/String;

    .line 84
    .line 85
    .line 86
    move-result-object v5

    .line 87
    iget-object v6, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 88
    .line 89
    invoke-virtual {v6}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPort()I

    .line 90
    .line 91
    .line 92
    move-result v6

    .line 93
    invoke-virtual {v4}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 94
    .line 95
    .line 96
    move-result-object v4

    .line 97
    new-instance v7, Ljava/lang/StringBuilder;

    .line 98
    .line 99
    const-string v8, "\u7aef\u53e3 "

    .line 100
    .line 101
    invoke-direct {v7, v8}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 105
    .line 106
    .line 107
    const-string v6, " \u76f4\u8fde "

    .line 108
    .line 109
    invoke-virtual {v7, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 110
    .line 111
    .line 112
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 113
    .line 114
    .line 115
    const-string v0, " \u4e0d\u6210\uff1a"

    .line 116
    .line 117
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 118
    .line 119
    .line 120
    invoke-virtual {v7, v4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 121
    .line 122
    .line 123
    const-string v0, "\uff0c\u7559\u7ed9\u7ba1\u9053"

    .line 124
    .line 125
    invoke-virtual {v7, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 126
    .line 127
    .line 128
    invoke-virtual {v7}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 129
    .line 130
    .line 131
    move-result-object v0

    .line 132
    invoke-static {v5, v0}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 133
    .line 134
    .line 135
    :try_start_2
    invoke-virtual {v1}, Ljava/net/Socket;->close()V
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_2

    .line 136
    .line 137
    .line 138
    :catch_2
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 139
    .line 140
    iput-boolean v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 141
    .line 142
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directFailed()V

    .line 143
    .line 144
    .line 145
    return-void
.end method

.method private static final openDirect$lambda$0(Lcom/dsh/mobile/LoopbackTunnel$Pipe;Ljava/net/Socket;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directReadLoop(Ljava/net/Socket;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final readLoop()V
    .locals 3

    .line 1
    const/16 v0, 0x4000

    .line 2
    .line 3
    new-array v0, v0, [B

    .line 4
    .line 5
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/net/Socket;->getInputStream()Ljava/io/InputStream;

    .line 8
    .line 9
    .line 10
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    goto :goto_0

    .line 12
    :catch_0
    const/4 v1, 0x0

    .line 13
    :goto_0
    if-nez v1, :cond_0

    .line 14
    .line 15
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 16
    .line 17
    .line 18
    return-void

    .line 19
    :cond_0
    :goto_1
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 20
    .line 21
    invoke-virtual {v2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-nez v2, :cond_1

    .line 26
    .line 27
    :try_start_1
    invoke-virtual {v1, v0}, Ljava/io/InputStream;->read([B)I

    .line 28
    .line 29
    .line 30
    move-result v2
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 31
    if-ltz v2, :cond_1

    .line 32
    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    invoke-static {v0, v2}, Ljava/util/Arrays;->copyOf([BI)[B

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    invoke-direct {p0, v2}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->forward([B)V

    .line 40
    .line 41
    .line 42
    goto :goto_1

    .line 43
    :catch_1
    :cond_1
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method private final rejectUnauthorized()V
    .locals 3

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const-string v1, "HTTP/1.1 403 Forbidden\r\nContent-Length: 0\r\nConnection: close\r\n\r\n"

    .line 8
    .line 9
    sget-object v2, Lr00;->c:Ljava/nio/charset/Charset;

    .line 10
    .line 11
    invoke-virtual {v1, v2}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0, v1}, Ljava/io/OutputStream;->write([B)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/io/OutputStream;->flush()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 22
    .line 23
    .line 24
    :catch_0
    :try_start_1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 25
    .line 26
    invoke-virtual {p0}, Ljava/net/Socket;->close()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 27
    .line 28
    .line 29
    :catch_1
    return-void
.end method

.method private final releaseReplay()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 5
    .line 6
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 7
    .line 8
    .line 9
    const/4 v1, 0x0

    .line 10
    iput v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 11
    .line 12
    monitor-exit v0

    .line 13
    return-void

    .line 14
    :catchall_0
    move-exception p0

    .line 15
    monitor-exit v0

    .line 16
    throw p0
.end method

.method private final rememberForReplay([B)V
    .locals 6

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 2
    .line 3
    const-wide/16 v2, 0x0

    .line 4
    .line 5
    cmp-long v0, v0, v2

    .line 6
    .line 7
    if-gtz v0, :cond_2

    .line 8
    .line 9
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayEnabled:Z

    .line 10
    .line 11
    if-eqz v0, :cond_2

    .line 12
    .line 13
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->pending:Ljava/util/ArrayList;

    .line 14
    .line 15
    monitor-enter v0

    .line 16
    :try_start_0
    iget-wide v4, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 17
    .line 18
    cmp-long v1, v4, v2

    .line 19
    .line 20
    if-gtz v1, :cond_1

    .line 21
    .line 22
    iget-boolean v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayEnabled:Z

    .line 23
    .line 24
    if-eqz v1, :cond_1

    .line 25
    .line 26
    iget v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 27
    .line 28
    array-length v2, p1

    .line 29
    add-int/2addr v1, v2

    .line 30
    const/high16 v2, 0x40000

    .line 31
    .line 32
    if-le v1, v2, :cond_0

    .line 33
    .line 34
    const/4 p1, 0x0

    .line 35
    iput-boolean p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayEnabled:Z

    .line 36
    .line 37
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 38
    .line 39
    invoke-virtual {v1}, Ljava/util/ArrayList;->clear()V

    .line 40
    .line 41
    .line 42
    iput p1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 43
    .line 44
    goto :goto_0

    .line 45
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replay:Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-virtual {v1, p1}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    iget v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I

    .line 51
    .line 52
    array-length p1, p1

    .line 53
    add-int/2addr v1, p1

    .line 54
    iput v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->replayBytes:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 55
    .line 56
    :cond_1
    :goto_0
    monitor-exit v0

    .line 57
    return-void

    .line 58
    :catchall_0
    move-exception p0

    .line 59
    monitor-exit v0

    .line 60
    throw p0

    .line 61
    :cond_2
    return-void
.end method

.method private final route([B)Z
    .locals 5

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 2
    .line 3
    const/4 v1, -0x1

    .line 4
    if-nez v0, :cond_0

    .line 5
    .line 6
    move v2, v1

    .line 7
    goto :goto_0

    .line 8
    :cond_0
    sget-object v2, Lcom/dsh/mobile/LoopbackTunnel$Pipe$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 9
    .line 10
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 11
    .line 12
    .line 13
    move-result v3

    .line 14
    aget v2, v2, v3

    .line 15
    .line 16
    :goto_0
    if-eq v2, v1, :cond_4

    .line 17
    .line 18
    const/4 v1, 0x0

    .line 19
    const/4 v3, 0x1

    .line 20
    if-eq v2, v3, :cond_2

    .line 21
    .line 22
    const/4 v4, 0x2

    .line 23
    if-ne v2, v4, :cond_1

    .line 24
    .line 25
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->webSocket:Ld93;

    .line 26
    .line 27
    if-eqz v0, :cond_4

    .line 28
    .line 29
    sget-object v1, Lfm;->Z:Lfm;

    .line 30
    .line 31
    invoke-static {p1}, Lfw1;->m([B)Lfm;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    check-cast v0, Ltb2;

    .line 36
    .line 37
    invoke-virtual {v0, v1, v4}, Ltb2;->g(Lfm;I)Z

    .line 38
    .line 39
    .line 40
    move-result v0

    .line 41
    if-eqz v0, :cond_4

    .line 42
    .line 43
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->rememberForReplay([B)V

    .line 44
    .line 45
    .line 46
    return v3

    .line 47
    :cond_1
    invoke-static {v0}, Loy3;->c(Ljava/lang/Object;)V

    .line 48
    .line 49
    .line 50
    throw v1

    .line 51
    :cond_2
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 52
    .line 53
    if-eqz v0, :cond_3

    .line 54
    .line 55
    invoke-virtual {v0}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 56
    .line 57
    .line 58
    move-result-object v1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 59
    :catch_0
    :cond_3
    if-eqz v1, :cond_4

    .line 60
    .line 61
    :try_start_1
    invoke-virtual {v1, p1}, Ljava/io/OutputStream;->write([B)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v1}, Ljava/io/OutputStream;->flush()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 65
    .line 66
    .line 67
    invoke-direct {p0, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->rememberForReplay([B)V

    .line 68
    .line 69
    .line 70
    return v3

    .line 71
    :catch_1
    :cond_4
    const/4 p0, 0x0

    .line 72
    return p0
.end method

.method private static final start$lambda$2(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->readLoop()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final start$lambda$3(Lcom/dsh/mobile/LoopbackTunnel$Pipe;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->openDirect()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final startTunnel()V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelStarted:Z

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
    iput-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelStarted:Z

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 10
    .line 11
    invoke-virtual {v1}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPreferredUrl()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 16
    .line 17
    invoke-virtual {v2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getUrls()Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    sub-int/2addr v2, v0

    .line 26
    const/4 v0, 0x0

    .line 27
    if-gez v2, :cond_1

    .line 28
    .line 29
    move v2, v0

    .line 30
    :cond_1
    invoke-static {v1, v0, v2}, Lhw3;->c(III)I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    invoke-direct {p0, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->connect(I)V

    .line 35
    .line 36
    .line 37
    return-void
.end method

.method private final tunnelGone()V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->tunnelDead:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_1

    .line 11
    .line 12
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->direct:Ljava/net/Socket;

    .line 21
    .line 22
    if-nez v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 25
    .line 26
    .line 27
    :cond_1
    return-void
.end method

.method private final writeOut([BLcom/dsh/mobile/LoopbackTunnel$Egress;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->egress:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 10
    .line 11
    if-eq v0, p2, :cond_1

    .line 12
    .line 13
    :cond_0
    return-void

    .line 14
    :cond_1
    iget-wide v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 15
    .line 16
    const-wide/16 v2, 0x0

    .line 17
    .line 18
    cmp-long v0, v0, v2

    .line 19
    .line 20
    if-nez v0, :cond_4

    .line 21
    .line 22
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 23
    .line 24
    if-ne p2, v0, :cond_2

    .line 25
    .line 26
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 27
    .line 28
    invoke-virtual {p2, v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->setPreferredEgress(Lcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 29
    .line 30
    .line 31
    goto :goto_0

    .line 32
    :cond_2
    iget p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->currentIndex:I

    .line 33
    .line 34
    if-ltz p2, :cond_3

    .line 35
    .line 36
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 37
    .line 38
    iget v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->currentIndex:I

    .line 39
    .line 40
    invoke-virtual {p2, v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->setPreferredUrl(I)V

    .line 41
    .line 42
    .line 43
    :cond_3
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 44
    .line 45
    sget-object v0, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 46
    .line 47
    invoke-virtual {p2, v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->setPreferredEgress(Lcom/dsh/mobile/LoopbackTunnel$Egress;)V

    .line 48
    .line 49
    .line 50
    :goto_0
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->releaseReplay()V

    .line 51
    .line 52
    .line 53
    :cond_4
    iget-wide v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 54
    .line 55
    array-length p2, p1

    .line 56
    int-to-long v2, p2

    .line 57
    add-long/2addr v0, v2

    .line 58
    iput-wide v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->receivedBytes:J

    .line 59
    .line 60
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->cachedKey:Ljava/lang/String;

    .line 61
    .line 62
    if-eqz p2, :cond_5

    .line 63
    .line 64
    invoke-direct {p0, p2, p1}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->captureResponse(Ljava/lang/String;[B)V

    .line 65
    .line 66
    .line 67
    :cond_5
    iget-object p2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->outLock:Ljava/lang/Object;

    .line 68
    .line 69
    monitor-enter p2

    .line 70
    :try_start_0
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 71
    .line 72
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 73
    .line 74
    .line 75
    move-result v0
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 76
    if-nez v0, :cond_6

    .line 77
    .line 78
    :try_start_1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->output:Ljava/io/OutputStream;

    .line 79
    .line 80
    if-eqz v0, :cond_6

    .line 81
    .line 82
    invoke-virtual {v0, p1}, Ljava/io/OutputStream;->write([B)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 83
    .line 84
    .line 85
    goto :goto_1

    .line 86
    :catch_0
    :try_start_2
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_0

    .line 87
    .line 88
    .line 89
    :cond_6
    :goto_1
    monitor-exit p2

    .line 90
    return-void

    .line 91
    :catchall_0
    move-exception p0

    .line 92
    monitor-exit p2

    .line 93
    throw p0
.end method


# virtual methods
.method public final close()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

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
    if-eqz v0, :cond_0

    .line 10
    .line 11
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 12
    .line 13
    invoke-static {v0}, Lcom/dsh/mobile/LoopbackTunnel;->access$getPipes$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/util/Set;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-interface {v0, p0}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closeTunnel()V

    .line 21
    .line 22
    .line 23
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->closeDirect()V

    .line 24
    .line 25
    .line 26
    :try_start_0
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 27
    .line 28
    invoke-virtual {p0}, Ljava/net/Socket;->close()V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    :catch_0
    :cond_0
    return-void
.end method

.method public final getTarget()Lcom/dsh/mobile/LoopbackTunnel$Target;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 2
    .line 3
    return-object p0
.end method

.method public final start()V
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/dsh/mobile/LoopbackTunnel;->access$getRequireAuth$p(Lcom/dsh/mobile/LoopbackTunnel;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->authorize()[B

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    if-nez v0, :cond_1

    .line 15
    .line 16
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    :cond_0
    move-object v0, v1

    .line 21
    :cond_1
    :try_start_0
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->socket:Ljava/net/Socket;

    .line 22
    .line 23
    invoke-virtual {v2}, Ljava/net/Socket;->getOutputStream()Ljava/io/OutputStream;

    .line 24
    .line 25
    .line 26
    move-result-object v2

    .line 27
    iput-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->output:Ljava/io/OutputStream;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_1

    .line 28
    .line 29
    if-eqz v0, :cond_6

    .line 30
    .line 31
    iget-object v2, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 32
    .line 33
    invoke-virtual {v2}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getCacheAssets()Z

    .line 34
    .line 35
    .line 36
    move-result v2

    .line 37
    if-eqz v2, :cond_6

    .line 38
    .line 39
    sget-object v2, Lcom/dsh/mobile/WebAssetCache;->INSTANCE:Lcom/dsh/mobile/WebAssetCache;

    .line 40
    .line 41
    invoke-virtual {v2, v0}, Lcom/dsh/mobile/WebAssetCache;->pathOf([B)Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    if-eqz v3, :cond_2

    .line 46
    .line 47
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/WebAssetCache;->keyOf(Ljava/lang/String;)Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object v1

    .line 51
    :cond_2
    if-eqz v1, :cond_6

    .line 52
    .line 53
    iget-object v3, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->this$0:Lcom/dsh/mobile/LoopbackTunnel;

    .line 54
    .line 55
    invoke-static {v3}, Lcom/dsh/mobile/LoopbackTunnel;->access$getCacheDir$p(Lcom/dsh/mobile/LoopbackTunnel;)Ljava/io/File;

    .line 56
    .line 57
    .line 58
    move-result-object v3

    .line 59
    invoke-virtual {v2, v3, v1}, Lcom/dsh/mobile/WebAssetCache;->read(Ljava/io/File;Ljava/lang/String;)[B

    .line 60
    .line 61
    .line 62
    move-result-object v3

    .line 63
    if-eqz v3, :cond_5

    .line 64
    .line 65
    :try_start_1
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->output:Ljava/io/OutputStream;

    .line 66
    .line 67
    if-eqz v0, :cond_3

    .line 68
    .line 69
    invoke-virtual {v2, v3}, Lcom/dsh/mobile/WebAssetCache;->forLocalReply([B)[B

    .line 70
    .line 71
    .line 72
    move-result-object v1

    .line 73
    invoke-virtual {v0, v1}, Ljava/io/OutputStream;->write([B)V

    .line 74
    .line 75
    .line 76
    :cond_3
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->output:Ljava/io/OutputStream;

    .line 77
    .line 78
    if-eqz v0, :cond_4

    .line 79
    .line 80
    invoke-virtual {v0}, Ljava/io/OutputStream;->flush()V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_0

    .line 81
    .line 82
    .line 83
    :catch_0
    :cond_4
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 84
    .line 85
    .line 86
    return-void

    .line 87
    :cond_5
    iput-object v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->cachedKey:Ljava/lang/String;

    .line 88
    .line 89
    :cond_6
    if-eqz v0, :cond_7

    .line 90
    .line 91
    invoke-direct {p0, v0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->forward([B)V

    .line 92
    .line 93
    .line 94
    :cond_7
    new-instance v0, Ljava/lang/Thread;

    .line 95
    .line 96
    new-instance v1, Lcom/dsh/mobile/h;

    .line 97
    .line 98
    const/4 v2, 0x2

    .line 99
    invoke-direct {v1, p0, v2}, Lcom/dsh/mobile/h;-><init>(Lcom/dsh/mobile/LoopbackTunnel$Pipe;B)V

    .line 100
    .line 101
    .line 102
    const-string v2, "dsh-preview-pipe"

    .line 103
    .line 104
    invoke-direct {v0, v1, v2}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 105
    .line 106
    .line 107
    const/4 v1, 0x1

    .line 108
    invoke-virtual {v0, v1}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 112
    .line 113
    .line 114
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 115
    .line 116
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getCanDirect()Z

    .line 117
    .line 118
    .line 119
    move-result v0

    .line 120
    if-eqz v0, :cond_8

    .line 121
    .line 122
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 123
    .line 124
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPreferredEgress()Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    sget-object v2, Lcom/dsh/mobile/LoopbackTunnel$Egress;->TUNNEL:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 129
    .line 130
    if-eq v0, v2, :cond_8

    .line 131
    .line 132
    iput-boolean v1, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->directPending:Z

    .line 133
    .line 134
    new-instance v0, Ljava/lang/Thread;

    .line 135
    .line 136
    new-instance v2, Lcom/dsh/mobile/h;

    .line 137
    .line 138
    const/4 v3, 0x3

    .line 139
    invoke-direct {v2, p0, v3}, Lcom/dsh/mobile/h;-><init>(Lcom/dsh/mobile/LoopbackTunnel$Pipe;B)V

    .line 140
    .line 141
    .line 142
    const-string v3, "dsh-preview-direct-connect"

    .line 143
    .line 144
    invoke-direct {v0, v2, v3}, Ljava/lang/Thread;-><init>(Ljava/lang/Runnable;Ljava/lang/String;)V

    .line 145
    .line 146
    .line 147
    invoke-virtual {v0, v1}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 148
    .line 149
    .line 150
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 151
    .line 152
    .line 153
    :cond_8
    iget-object v0, p0, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->target:Lcom/dsh/mobile/LoopbackTunnel$Target;

    .line 154
    .line 155
    invoke-virtual {v0}, Lcom/dsh/mobile/LoopbackTunnel$Target;->getPreferredEgress()Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 156
    .line 157
    .line 158
    move-result-object v0

    .line 159
    sget-object v1, Lcom/dsh/mobile/LoopbackTunnel$Egress;->DIRECT:Lcom/dsh/mobile/LoopbackTunnel$Egress;

    .line 160
    .line 161
    if-eq v0, v1, :cond_9

    .line 162
    .line 163
    invoke-direct {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->startTunnel()V

    .line 164
    .line 165
    .line 166
    :cond_9
    return-void

    .line 167
    :catch_1
    invoke-virtual {p0}, Lcom/dsh/mobile/LoopbackTunnel$Pipe;->close()V

    .line 168
    .line 169
    .line 170
    return-void
.end method
