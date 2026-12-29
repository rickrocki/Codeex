.class final Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsn2;


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/facebook/react/devsupport/MultipartStreamReader;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "FixedLengthSource"
.end annotation


# instance fields
.field private remaining:J

.field private final upstream:Luk;


# direct methods
.method public constructor <init>(Luk;J)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->upstream:Luk;

    .line 8
    .line 9
    iput-wide p2, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->remaining:J

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public close()V
    .locals 0

    .line 1
    return-void
.end method

.method public read(Luk;J)J
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const-wide/16 v0, 0x0

    .line 5
    .line 6
    cmp-long v2, p2, v0

    .line 7
    .line 8
    if-nez v2, :cond_0

    .line 9
    .line 10
    return-wide v0

    .line 11
    :cond_0
    iget-wide v2, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->remaining:J

    .line 12
    .line 13
    cmp-long v0, v2, v0

    .line 14
    .line 15
    const-wide/16 v4, -0x1

    .line 16
    .line 17
    if-nez v0, :cond_1

    .line 18
    .line 19
    return-wide v4

    .line 20
    :cond_1
    invoke-static {p2, p3, v2, v3}, Ljava/lang/Math;->min(JJ)J

    .line 21
    .line 22
    .line 23
    move-result-wide p2

    .line 24
    iget-object v0, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->upstream:Luk;

    .line 25
    .line 26
    invoke-virtual {v0, p1, p2, p3}, Luk;->read(Luk;J)J

    .line 27
    .line 28
    .line 29
    move-result-wide p1

    .line 30
    cmp-long p3, p1, v4

    .line 31
    .line 32
    if-nez p3, :cond_2

    .line 33
    .line 34
    return-wide v4

    .line 35
    :cond_2
    iget-wide v0, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->remaining:J

    .line 36
    .line 37
    sub-long/2addr v0, p1

    .line 38
    iput-wide v0, p0, Lcom/facebook/react/devsupport/MultipartStreamReader$FixedLengthSource;->remaining:J

    .line 39
    .line 40
    return-wide p1
.end method

.method public timeout()Llx2;
    .locals 0

    .line 1
    sget-object p0, Llx2;->d:Lkx2;

    .line 2
    .line 3
    return-object p0
.end method
