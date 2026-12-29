.class final Lcom/dsh/mobile/ProbeStamp;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private volatile firstByteAt:J

.field private volatile sentAt:J


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getFirstByteAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ProbeStamp;->firstByteAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getSentAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/ProbeStamp;->sentAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final setFirstByteAt(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/ProbeStamp;->firstByteAt:J

    .line 2
    .line 3
    return-void
.end method

.method public final setSentAt(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/ProbeStamp;->sentAt:J

    .line 2
    .line 3
    return-void
.end method
