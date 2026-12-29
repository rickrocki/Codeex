.class final Lcom/dsh/mobile/DownloaderModule$Job;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/DownloaderModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Job"
.end annotation


# instance fields
.field private volatile call:Lvm;

.field private final closed:Ljava/util/concurrent/atomic/AtomicBoolean;

.field private volatile expectedBytes:J

.field private final id:Ljava/lang/String;

.field private volatile lastProgressAt:J

.field private final options:Lcom/dsh/mobile/DownloaderModule$Options;

.field private volatile responseHeaders:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private volatile status:I

.field private volatile totalTimer:Ljava/util/concurrent/ScheduledFuture;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;"
        }
    .end annotation
.end field

.field private volatile written:J


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/dsh/mobile/DownloaderModule$Options;)V
    .locals 0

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
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->id:Ljava/lang/String;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/dsh/mobile/DownloaderModule$Job;->options:Lcom/dsh/mobile/DownloaderModule$Options;

    .line 13
    .line 14
    new-instance p1, Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 15
    .line 16
    const/4 p2, 0x0

    .line 17
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicBoolean;-><init>(Z)V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 21
    .line 22
    sget-object p1, Lwk0;->W:Lwk0;

    .line 23
    .line 24
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->responseHeaders:Ljava/util/Map;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final getCall()Lvm;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->call:Lvm;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getClosed()Ljava/util/concurrent/atomic/AtomicBoolean;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->closed:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getExpectedBytes()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->expectedBytes:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastProgressAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->lastProgressAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getOptions()Lcom/dsh/mobile/DownloaderModule$Options;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->options:Lcom/dsh/mobile/DownloaderModule$Options;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getResponseHeaders()Ljava/util/Map;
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
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->responseHeaders:Ljava/util/Map;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStatus()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->status:I

    .line 2
    .line 3
    return p0
.end method

.method public final getTotalTimer()Ljava/util/concurrent/ScheduledFuture;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->totalTimer:Ljava/util/concurrent/ScheduledFuture;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getWritten()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/DownloaderModule$Job;->written:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final setCall(Lvm;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->call:Lvm;

    .line 2
    .line 3
    return-void
.end method

.method public final setExpectedBytes(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->expectedBytes:J

    .line 2
    .line 3
    return-void
.end method

.method public final setLastProgressAt(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->lastProgressAt:J

    .line 2
    .line 3
    return-void
.end method

.method public final setResponseHeaders(Ljava/util/Map;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/String;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->responseHeaders:Ljava/util/Map;

    .line 5
    .line 6
    return-void
.end method

.method public final setStatus(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->status:I

    .line 2
    .line 3
    return-void
.end method

.method public final setTotalTimer(Ljava/util/concurrent/ScheduledFuture;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->totalTimer:Ljava/util/concurrent/ScheduledFuture;

    .line 2
    .line 3
    return-void
.end method

.method public final setWritten(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/DownloaderModule$Job;->written:J

    .line 2
    .line 3
    return-void
.end method
