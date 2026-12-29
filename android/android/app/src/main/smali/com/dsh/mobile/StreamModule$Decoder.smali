.class final Lcom/dsh/mobile/StreamModule$Decoder;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/StreamModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "Decoder"
.end annotation


# instance fields
.field private final aadPrefix:Ljava/lang/String;

.field private final connectMs:J

.field private volatile heartbeatSeen:Z

.field private final key:[B

.field private volatile lastFrameAt:J

.field private malformed:I

.field private volatile opened:Z

.field private final replacing:Ljava/lang/String;

.field private seq:J

.field private final settledScope:Ljava/lang/String;

.field private final settledSeq:Ljava/util/concurrent/ConcurrentHashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field

.field private final silentMs:J


# direct methods
.method public constructor <init>([BLjava/lang/String;JJLjava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p8}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->key:[B

    .line 14
    .line 15
    iput-object p2, p0, Lcom/dsh/mobile/StreamModule$Decoder;->aadPrefix:Ljava/lang/String;

    .line 16
    .line 17
    iput-wide p3, p0, Lcom/dsh/mobile/StreamModule$Decoder;->connectMs:J

    .line 18
    .line 19
    iput-wide p5, p0, Lcom/dsh/mobile/StreamModule$Decoder;->silentMs:J

    .line 20
    .line 21
    iput-object p7, p0, Lcom/dsh/mobile/StreamModule$Decoder;->replacing:Ljava/lang/String;

    .line 22
    .line 23
    iput-object p8, p0, Lcom/dsh/mobile/StreamModule$Decoder;->settledScope:Ljava/lang/String;

    .line 24
    .line 25
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 26
    .line 27
    .line 28
    move-result-wide p1

    .line 29
    iput-wide p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->lastFrameAt:J

    .line 30
    .line 31
    new-instance p1, Ljava/util/concurrent/ConcurrentHashMap;

    .line 32
    .line 33
    invoke-direct {p1}, Ljava/util/concurrent/ConcurrentHashMap;-><init>()V

    .line 34
    .line 35
    .line 36
    iput-object p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->settledSeq:Ljava/util/concurrent/ConcurrentHashMap;

    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final getAadPrefix()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->aadPrefix:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getConnectMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->connectMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getHeartbeatSeen()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->heartbeatSeen:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getKey()[B
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->key:[B

    .line 2
    .line 3
    return-object p0
.end method

.method public final getLastFrameAt()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->lastFrameAt:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getMalformed()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->malformed:I

    .line 2
    .line 3
    return p0
.end method

.method public final getOpened()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->opened:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getReplacing()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->replacing:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSeq()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->seq:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getSettledScope()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->settledScope:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSettledSeq()Ljava/util/concurrent/ConcurrentHashMap;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/concurrent/ConcurrentHashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->settledSeq:Ljava/util/concurrent/ConcurrentHashMap;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSilentMs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/StreamModule$Decoder;->silentMs:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final setHeartbeatSeen(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->heartbeatSeen:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setLastFrameAt(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->lastFrameAt:J

    .line 2
    .line 3
    return-void
.end method

.method public final setMalformed(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->malformed:I

    .line 2
    .line 3
    return-void
.end method

.method public final setOpened(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->opened:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setSeq(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/dsh/mobile/StreamModule$Decoder;->seq:J

    .line 2
    .line 3
    return-void
.end method
