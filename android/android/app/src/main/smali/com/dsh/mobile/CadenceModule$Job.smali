.class final Lcom/dsh/mobile/CadenceModule$Job;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/CadenceModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Job"
.end annotation


# instance fields
.field private future:Ljava/util/concurrent/ScheduledFuture;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;"
        }
    .end annotation
.end field

.field private final id:Ljava/lang/String;

.field private intervalMs:J

.field private nextAt:J


# direct methods
.method public constructor <init>(Ljava/lang/String;JJLjava/util/concurrent/ScheduledFuture;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "JJ",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/CadenceModule$Job;->id:Ljava/lang/String;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/dsh/mobile/CadenceModule$Job;->intervalMs:J

    .line 10
    .line 11
    iput-wide p4, p0, Lcom/dsh/mobile/CadenceModule$Job;->nextAt:J

    .line 12
    .line 13
    iput-object p6, p0, Lcom/dsh/mobile/CadenceModule$Job;->future:Ljava/util/concurrent/ScheduledFuture;

    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final getFuture()Ljava/util/concurrent/ScheduledFuture;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/CadenceModule$Job;->future:Ljava/util/concurrent/ScheduledFuture;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/CadenceModule$Job;->id:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getIntervalMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/CadenceModule$Job;->intervalMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getNextAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/CadenceModule$Job;->nextAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final setFuture(Ljava/util/concurrent/ScheduledFuture;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/concurrent/ScheduledFuture<",
            "*>;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/CadenceModule$Job;->future:Ljava/util/concurrent/ScheduledFuture;

    .line 2
    .line 3
    return-void
.end method

.method public final setIntervalMs(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/CadenceModule$Job;->intervalMs:J

    .line 2
    .line 3
    return-void
.end method

.method public final setNextAt(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/CadenceModule$Job;->nextAt:J

    .line 2
    .line 3
    return-void
.end method
