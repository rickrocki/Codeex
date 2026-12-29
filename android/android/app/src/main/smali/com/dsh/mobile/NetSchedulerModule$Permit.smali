.class final Lcom/dsh/mobile/NetSchedulerModule$Permit;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/NetSchedulerModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Permit"
.end annotation


# instance fields
.field private final host:Ljava/lang/String;

.field private final id:Ljava/lang/String;

.field private final kind:Ljava/lang/String;

.field private final priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

.field private final promise:Lcom/facebook/react/bridge/Promise;

.field private final seq:J

.field private final settled:Ljava/util/concurrent/atomic/AtomicBoolean;


# direct methods
.method public constructor <init>(Ljava/lang/String;JLcom/dsh/mobile/NetSchedulerModule$Priority;Ljava/lang/String;Ljava/lang/String;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->id:Ljava/lang/String;

    .line 20
    .line 21
    iput-wide p2, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->seq:J

    .line 22
    .line 23
    iput-object p4, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 24
    .line 25
    iput-object p5, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->kind:Ljava/lang/String;

    .line 26
    .line 27
    iput-object p6, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->host:Ljava/lang/String;

    .line 28
    .line 29
    iput-object p7, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->promise:Lcom/facebook/react/bridge/Promise;

    .line 30
    .line 31
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 32
    .line 33
    const/4 p2, 0x0

    .line 34
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 35
    .line 36
    .line 37
    iput-object p1, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 38
    .line 39
    return-void
.end method


# virtual methods
.method public final getHost()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->host:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getKind()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->kind:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPriority()Lcom/dsh/mobile/NetSchedulerModule$Priority;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->priority:Lcom/dsh/mobile/NetSchedulerModule$Priority;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPromise()Lcom/facebook/react/bridge/Promise;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->promise:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeq()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->seq:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getSettled()Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/NetSchedulerModule$Permit;->settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method
