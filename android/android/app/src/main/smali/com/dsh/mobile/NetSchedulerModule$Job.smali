.class final Lcom/dsh/mobile/NetSchedulerModule$Job;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/NetSchedulerModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Job"
.end annotation


# instance fields
.field private final body:Ljava/lang/String;

.field private volatile call:Lvm;

.field private volatile canceled:Z

.field private final headers:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final host:Ljava/lang/String;

.field private final id:Ljava/lang/String;

.field private final method:Ljava/lang/String;

.field private final priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

.field private final promise:Lcom/facebook/react/bridge/Promise;

.field private final seq:J

.field private final settled:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private final timeoutMs:J

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;JLjava/lang/String;Ljava/lang/String;Ljava/util/Map;Ljava/lang/String;Lcom/dsh/mobile/NetSchedulerModule$Priority;JLcom/facebook/react/bridge/Promise;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "J",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;",
            "Ljava/lang/String;",
            "Lcom/dsh/mobile/NetSchedulerModule$Priority;",
            "J",
            "Lcom/facebook/react/bridge/Promise;",
            ")V"
        }
    .end annotation

    .line 1
    const-string v0, ""

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 22
    .line 23
    .line 24
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->id:Ljava/lang/String;

    .line 25
    .line 26
    iput-wide p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->seq:J

    .line 27
    .line 28
    iput-object p4, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->method:Ljava/lang/String;

    .line 29
    .line 30
    iput-object p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->url:Ljava/lang/String;

    .line 31
    .line 32
    iput-object p6, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->headers:Ljava/util/Map;

    .line 33
    .line 34
    iput-object p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->body:Ljava/lang/String;

    .line 35
    .line 36
    iput-object p8, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 37
    .line 38
    iput-wide p9, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->timeoutMs:J

    .line 39
    .line 40
    iput-object p11, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->promise:Lcom/facebook/react/bridge/Promise;

    .line 41
    .line 42
    :try_start_0
    new-instance p1, Ljava/net/URI;

    .line 43
    .line 44
    invoke-direct {p1, p5}, Ljava/net/URI;-><init>(Ljava/lang/String;)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {p1}, Ljava/net/URI;->getHost()Ljava/lang/String;

    .line 48
    .line 49
    .line 50
    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 51
    if-eqz p1, :cond_0

    .line 52
    .line 53
    move-object v0, p1

    .line 54
    :catch_0
    :cond_0
    iput-object v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->host:Ljava/lang/String;

    .line 55
    .line 56
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 57
    .line 58
    const/4 p2, 0x0

    .line 59
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 60
    .line 61
    .line 62
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 63
    .line 64
    return-void
.end method


# virtual methods
.method public final getBody()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->body:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCall()Lvm;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->call:Lvm;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCanceled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->canceled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getHeaders()Ljava/util/Map;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->headers:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getHost()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->host:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMethod()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->method:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPromise()Lcom/facebook/react/bridge/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->promise:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeq()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->seq:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTimeoutMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->timeoutMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setCall(Lvm;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->call:Lvm;

    .line 2
    .line 3
    return-void
.end method

.method public final setCanceled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Job;->canceled:Z

    .line 2
    .line 3
    return-void
.end method
