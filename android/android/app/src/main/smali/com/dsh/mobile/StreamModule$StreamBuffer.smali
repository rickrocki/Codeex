.class final Lcom/dsh/mobile/StreamModule$StreamBuffer;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/StreamModule;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "StreamBuffer"
.end annotation


# instance fields
.field private buffering:Z

.field private cancelled:Z

.field private flushing:Z

.field private final monitor:Ljava/lang/Object;

.field private final pending:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private pendingBytes:I

.field private final plaintext:Z


# direct methods
.method public constructor <init>(Z)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->plaintext:Z

    .line 5
    .line 6
    new-instance p1, Ljava/lang/Object;

    .line 7
    .line 8
    invoke-direct {p1}, Ljava/lang/Object;-><init>()V

    .line 9
    .line 10
    .line 11
    iput-object p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 12
    .line 13
    new-instance p1, Lpa;

    .line 14
    .line 15
    invoke-direct {p1}, Lpa;-><init>()V

    .line 16
    .line 17
    .line 18
    iput-object p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final appendLocked(Ljava/lang/String;)Z
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 7
    .line 8
    .line 9
    iget v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 10
    .line 11
    sget-object v1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 12
    .line 13
    invoke-virtual {p1, v1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    array-length p1, p1

    .line 21
    add-int/2addr v0, p1

    .line 22
    iput v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 23
    .line 24
    iget-boolean p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->plaintext:Z

    .line 25
    .line 26
    if-eqz p1, :cond_0

    .line 27
    .line 28
    const/16 v0, 0x1000

    .line 29
    .line 30
    goto :goto_0

    .line 31
    :cond_0
    const/16 v0, 0x200

    .line 32
    .line 33
    :goto_0
    if-eqz p1, :cond_1

    .line 34
    .line 35
    const/high16 p1, 0x800000

    .line 36
    .line 37
    goto :goto_1

    .line 38
    :cond_1
    const/high16 p1, 0x200000

    .line 39
    .line 40
    :goto_1
    const/4 v1, 0x0

    .line 41
    :goto_2
    iget-object v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 42
    .line 43
    invoke-virtual {v2}, Lpa;->b()I

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    const/4 v3, 0x1

    .line 48
    if-gt v2, v0, :cond_3

    .line 49
    .line 50
    iget v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 51
    .line 52
    if-le v2, p1, :cond_2

    .line 53
    .line 54
    iget-object v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 55
    .line 56
    invoke-virtual {v2}, Lpa;->b()I

    .line 57
    .line 58
    .line 59
    move-result v2

    .line 60
    if-gt v2, v3, :cond_3

    .line 61
    .line 62
    :cond_2
    return v1

    .line 63
    :cond_3
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 64
    .line 65
    invoke-virtual {v1}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    move-result-object v1

    .line 69
    check-cast v1, Ljava/lang/String;

    .line 70
    .line 71
    iget v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 72
    .line 73
    sget-object v4, Lr00;->a:Ljava/nio/charset/Charset;

    .line 74
    .line 75
    invoke-virtual {v1, v4}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 76
    .line 77
    .line 78
    move-result-object v1

    .line 79
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    array-length v1, v1

    .line 83
    sub-int/2addr v2, v1

    .line 84
    iput v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 85
    .line 86
    move v1, v3

    .line 87
    goto :goto_2
.end method

.method public final beginFlush()Z
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 13
    .line 14
    invoke-virtual {v1}, Lpa;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 22
    .line 23
    goto :goto_0

    .line 24
    :cond_0
    const/4 v1, 0x0

    .line 25
    :goto_0
    monitor-exit v0

    .line 26
    return v1

    .line 27
    :catchall_0
    move-exception p0

    .line 28
    monitor-exit v0

    .line 29
    throw p0
.end method

.method public final cancel()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x1

    .line 5
    :try_start_0
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 6
    .line 7
    const/4 v1, 0x0

    .line 8
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 9
    .line 10
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 11
    .line 12
    invoke-virtual {p0}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 13
    .line 14
    .line 15
    monitor-exit v0

    .line 16
    return-void

    .line 17
    :catchall_0
    move-exception p0

    .line 18
    monitor-exit v0

    .line 19
    throw p0
.end method

.method public final endFlush()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    const/4 v1, 0x0

    .line 5
    :try_start_0
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 10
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

.method public final finishDrain()Ljava/util/List;
    .locals 3
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :goto_0
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 5
    .line 6
    if-eqz v1, :cond_0

    .line 7
    .line 8
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 13
    .line 14
    invoke-virtual {v1}, Ljava/lang/Object;->wait()V

    .line 15
    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 19
    .line 20
    invoke-static {v1}, Lp20;->W(Ljava/lang/Iterable;)Ljava/util/List;

    .line 21
    .line 22
    .line 23
    move-result-object v1

    .line 24
    iget-object v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 25
    .line 26
    invoke-virtual {v2}, Lpa;->clear()V

    .line 27
    .line 28
    .line 29
    const/4 v2, 0x0

    .line 30
    iput v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 31
    .line 32
    monitor-exit v0

    .line 33
    return-object v1

    .line 34
    :catchall_0
    move-exception p0

    .line 35
    monitor-exit v0

    .line 36
    throw p0
.end method

.method public final getBuffering()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->buffering:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCancelled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getFlushing()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getMonitor()Ljava/lang/Object;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPending()Lpa;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lpa;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPendingBytes()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 2
    .line 3
    return p0
.end method

.method public final getPlaintext()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->plaintext:Z

    .line 2
    .line 3
    return p0
.end method

.method public final nextForFlush()Ljava/lang/String;
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->buffering:Z

    .line 9
    .line 10
    if-nez v1, :cond_0

    .line 11
    .line 12
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 13
    .line 14
    invoke-virtual {v1}, Lpa;->isEmpty()Z

    .line 15
    .line 16
    .line 17
    move-result v1

    .line 18
    if-nez v1, :cond_0

    .line 19
    .line 20
    iget-object v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pending:Lpa;

    .line 21
    .line 22
    invoke-virtual {v1}, Lpa;->removeFirst()Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    check-cast v1, Ljava/lang/String;

    .line 27
    .line 28
    iget v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 29
    .line 30
    sget-object v3, Lr00;->a:Ljava/nio/charset/Charset;

    .line 31
    .line 32
    invoke-virtual {v1, v3}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 33
    .line 34
    .line 35
    move-result-object v3

    .line 36
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 37
    .line 38
    .line 39
    array-length v3, v3

    .line 40
    sub-int/2addr v2, v3

    .line 41
    iput v2, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 42
    .line 43
    goto :goto_0

    .line 44
    :cond_0
    const/4 v1, 0x0

    .line 45
    iput-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 46
    .line 47
    iget-object p0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 48
    .line 49
    invoke-virtual {p0}, Ljava/lang/Object;->notifyAll()V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 50
    .line 51
    .line 52
    const/4 v1, 0x0

    .line 53
    :goto_0
    monitor-exit v0

    .line 54
    return-object v1

    .line 55
    :catchall_0
    move-exception p0

    .line 56
    monitor-exit v0

    .line 57
    throw p0
.end method

.method public final offer(Ljava/lang/String;)Lcom/dsh/mobile/StreamModule$Offer;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->monitor:Ljava/lang/Object;

    .line 5
    .line 6
    monitor-enter v0

    .line 7
    :try_start_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 8
    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    sget-object p0, Lcom/dsh/mobile/StreamModule$Offer;->DIRECT:Lcom/dsh/mobile/StreamModule$Offer;

    .line 12
    .line 13
    goto :goto_0

    .line 14
    :cond_0
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->buffering:Z

    .line 15
    .line 16
    if-nez v1, :cond_1

    .line 17
    .line 18
    iget-boolean v1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 19
    .line 20
    if-nez v1, :cond_1

    .line 21
    .line 22
    sget-object p0, Lcom/dsh/mobile/StreamModule$Offer;->DIRECT:Lcom/dsh/mobile/StreamModule$Offer;

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_1
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/StreamModule$StreamBuffer;->appendLocked(Ljava/lang/String;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    if-eqz p0, :cond_2

    .line 30
    .line 31
    sget-object p0, Lcom/dsh/mobile/StreamModule$Offer;->OVERFLOW:Lcom/dsh/mobile/StreamModule$Offer;

    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_2
    sget-object p0, Lcom/dsh/mobile/StreamModule$Offer;->BUFFERED:Lcom/dsh/mobile/StreamModule$Offer;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 35
    .line 36
    :goto_0
    monitor-exit v0

    .line 37
    return-object p0

    .line 38
    :catchall_0
    move-exception p0

    .line 39
    monitor-exit v0

    .line 40
    throw p0
.end method

.method public final setBuffering(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->buffering:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setCancelled(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->cancelled:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setFlushing(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->flushing:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setPendingBytes(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/StreamModule$StreamBuffer;->pendingBytes:I

    .line 2
    .line 3
    return-void
.end method
