.class final Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/TaskKeepAliveService;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "RequestSeal"
.end annotation


# instance fields
.field private final keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

.field private final nonce:Ljava/lang/String;

.field private final ts:J

.field private final url:Ljava/lang/String;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)V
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
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 14
    .line 15
    iput-wide p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 16
    .line 17
    iput-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 18
    .line 19
    iput-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 20
    .line 21
    return-void
.end method

.method public static synthetic copy$default(Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;ILjava/lang/Object;)Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
    .locals 0

    .line 1
    and-int/lit8 p7, p6, 0x1

    .line 2
    .line 3
    if-eqz p7, :cond_0

    .line 4
    .line 5
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p7, p6, 0x2

    .line 8
    .line 9
    if-eqz p7, :cond_1

    .line 10
    .line 11
    iget-wide p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p7, p6, 0x4

    .line 14
    .line 15
    if-eqz p7, :cond_2

    .line 16
    .line 17
    iget-object p4, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p6, p6, 0x8

    .line 20
    .line 21
    if-eqz p6, :cond_3

    .line 22
    .line 23
    iget-object p5, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 24
    .line 25
    :cond_3
    move-object p6, p4

    .line 26
    move-object p7, p5

    .line 27
    move-wide p4, p2

    .line 28
    move-object p2, p0

    .line 29
    move-object p3, p1

    .line 30
    invoke-virtual/range {p2 .. p7}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->copy(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 31
    .line 32
    .line 33
    move-result-object p0

    .line 34
    return-object p0
.end method


# virtual methods
.method public final component1()Lcom/dsh/mobile/DeviceEnvelope$Keys;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final component3()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component4()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;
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
    new-instance p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 11
    .line 12
    invoke-direct/range {p0 .. p5}, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;-><init>(Lcom/dsh/mobile/DeviceEnvelope$Keys;JLjava/lang/String;Ljava/lang/String;)V

    .line 13
    .line 14
    .line 15
    return-object p0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 7

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-wide v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 25
    .line 26
    iget-wide v5, p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 27
    .line 28
    cmp-long v1, v3, v5

    .line 29
    .line 30
    if-eqz v1, :cond_3

    .line 31
    .line 32
    return v2

    .line 33
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 34
    .line 35
    iget-object v3, p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 36
    .line 37
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-nez v1, :cond_4

    .line 42
    .line 43
    return v2

    .line 44
    :cond_4
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 45
    .line 46
    iget-object p1, p1, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 49
    .line 50
    .line 51
    move-result p0

    .line 52
    if-nez p0, :cond_5

    .line 53
    .line 54
    return v2

    .line 55
    :cond_5
    return v0
.end method

.method public final getKeys()Lcom/dsh/mobile/DeviceEnvelope$Keys;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getNonce()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTs()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getUrl()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-wide v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 11
    .line 12
    invoke-static {v0, v1, v2, v3}, Lc70;->c(IIJ)I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    iget-object v2, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 17
    .line 18
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/String;->hashCode()I

    .line 25
    .line 26
    .line 27
    move-result p0

    .line 28
    add-int/2addr p0, v0

    .line 29
    return p0
.end method

.method public toString()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->keys:Lcom/dsh/mobile/DeviceEnvelope$Keys;

    .line 2
    .line 3
    iget-wide v1, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->ts:J

    .line 4
    .line 5
    iget-object v3, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->nonce:Ljava/lang/String;

    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$RequestSeal;->url:Ljava/lang/String;

    .line 8
    .line 9
    new-instance v4, Ljava/lang/StringBuilder;

    .line 10
    .line 11
    const-string v5, "RequestSeal(keys="

    .line 12
    .line 13
    invoke-direct {v4, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 17
    .line 18
    .line 19
    const-string v0, ", ts="

    .line 20
    .line 21
    invoke-virtual {v4, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 22
    .line 23
    .line 24
    invoke-virtual {v4, v1, v2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    .line 25
    .line 26
    .line 27
    const-string v0, ", nonce="

    .line 28
    .line 29
    const-string v1, ", url="

    .line 30
    .line 31
    invoke-static {v4, v0, v3, v1, p0}, Lo50;->w(Ljava/lang/StringBuilder;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    const-string p0, ")"

    .line 35
    .line 36
    invoke-virtual {v4, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 37
    .line 38
    .line 39
    invoke-virtual {v4}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0
.end method
