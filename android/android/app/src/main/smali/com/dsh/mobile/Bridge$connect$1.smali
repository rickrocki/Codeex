.class public final Lcom/dsh/mobile/Bridge$connect$1;
.super Lf93;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/Bridge;->connect()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/dsh/mobile/Bridge;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/Bridge;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onClosed(Ld93;ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 8
    .line 9
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->access$gone(Lcom/dsh/mobile/Bridge;Ld93;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public onClosing(Ld93;ILjava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    :try_start_0
    check-cast p1, Ltb2;

    .line 8
    .line 9
    const/16 p0, 0x3e8

    .line 10
    .line 11
    const/4 p2, 0x0

    .line 12
    invoke-virtual {p1, p0, p2}, Ltb2;->b(ILjava/lang/String;)Z
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 13
    .line 14
    .line 15
    :catch_0
    return-void
.end method

.method public onFailure(Ld93;Ljava/lang/Throwable;Lqe2;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    new-instance p3, Ljava/lang/StringBuilder;

    .line 12
    .line 13
    const-string v0, "ws failure: "

    .line 14
    .line 15
    invoke-direct {p3, v0}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 19
    .line 20
    .line 21
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 22
    .line 23
    .line 24
    move-result-object p2

    .line 25
    const-string p3, "DSH-MQTT"

    .line 26
    .line 27
    invoke-static {p3, p2}, Landroid/util/Log;->d(Ljava/lang/String;Ljava/lang/String;)I

    .line 28
    .line 29
    .line 30
    iget-object p0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 31
    .line 32
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->access$gone(Lcom/dsh/mobile/Bridge;Ld93;)V

    .line 33
    .line 34
    .line 35
    return-void
.end method

.method public onMessage(Ld93;Lfm;)V
    .locals 1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 42
    iget-object v0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    invoke-static {v0}, Lcom/dsh/mobile/Bridge;->access$getStopped$p(Lcom/dsh/mobile/Bridge;)Ljava/util/concurrent/atomic/AtomicBoolean;

    move-result-object v0

    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    move-result v0

    if-nez v0, :cond_0

    iget-object v0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    invoke-static {v0}, Lcom/dsh/mobile/Bridge;->access$getWs$p(Lcom/dsh/mobile/Bridge;)Ld93;

    move-result-object v0

    if-ne p1, v0, :cond_0

    .line 43
    iget-object p0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    invoke-virtual {p2}, Lfm;->j()[B

    move-result-object p1

    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->access$feed(Lcom/dsh/mobile/Bridge;[B)V

    :cond_0
    return-void
.end method

.method public onMessage(Ld93;Ljava/lang/String;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 8
    .line 9
    invoke-static {v0}, Lcom/dsh/mobile/Bridge;->access$getStopped$p(Lcom/dsh/mobile/Bridge;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 14
    .line 15
    .line 16
    move-result v0

    .line 17
    if-nez v0, :cond_0

    .line 18
    .line 19
    iget-object v0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 20
    .line 21
    invoke-static {v0}, Lcom/dsh/mobile/Bridge;->access$getWs$p(Lcom/dsh/mobile/Bridge;)Ld93;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    if-ne p1, v0, :cond_0

    .line 26
    .line 27
    iget-object p0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 28
    .line 29
    sget-object p1, Lr00;->a:Ljava/nio/charset/Charset;

    .line 30
    .line 31
    invoke-virtual {p2, p1}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 32
    .line 33
    .line 34
    move-result-object p1

    .line 35
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->access$feed(Lcom/dsh/mobile/Bridge;[B)V

    .line 39
    .line 40
    .line 41
    :cond_0
    return-void
.end method

.method public onOpen(Ld93;Lqe2;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p2, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 8
    .line 9
    invoke-static {p2}, Lcom/dsh/mobile/Bridge;->access$getStopped$p(Lcom/dsh/mobile/Bridge;)Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 10
    .line 11
    .line 12
    move-result-object p2

    .line 13
    invoke-virtual {p2}, Ljava/util/concurrent/atomic/AtomicBoolean;->get()Z

    .line 14
    .line 15
    .line 16
    move-result p2

    .line 17
    if-eqz p2, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    check-cast p1, Ltb2;

    .line 21
    .line 22
    const/16 p2, 0x3e8

    .line 23
    .line 24
    invoke-virtual {p1, p2, p0}, Ltb2;->b(ILjava/lang/String;)Z

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    :cond_0
    iget-object p2, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 29
    .line 30
    invoke-static {p2, p1}, Lcom/dsh/mobile/Bridge;->access$setWs$p(Lcom/dsh/mobile/Bridge;Ld93;)V

    .line 31
    .line 32
    .line 33
    iget-object p1, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 34
    .line 35
    const-wide/16 v0, 0x3e8

    .line 36
    .line 37
    invoke-static {p1, v0, v1}, Lcom/dsh/mobile/Bridge;->access$setBackoffMs$p(Lcom/dsh/mobile/Bridge;J)V

    .line 38
    .line 39
    .line 40
    iget-object p1, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 41
    .line 42
    const/4 p2, 0x1

    .line 43
    invoke-static {p1, p2}, Lcom/dsh/mobile/Bridge;->access$setPongSeen$p(Lcom/dsh/mobile/Bridge;Z)V

    .line 44
    .line 45
    .line 46
    iget-object p1, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 47
    .line 48
    const/4 p2, 0x0

    .line 49
    invoke-static {p1, p2}, Lcom/dsh/mobile/Bridge;->access$setMissedPings$p(Lcom/dsh/mobile/Bridge;I)V

    .line 50
    .line 51
    .line 52
    iget-object p0, p0, Lcom/dsh/mobile/Bridge$connect$1;->this$0:Lcom/dsh/mobile/Bridge;

    .line 53
    .line 54
    invoke-static {p0}, Lcom/dsh/mobile/Bridge;->access$getClientId$p(Lcom/dsh/mobile/Bridge;)Ljava/lang/String;

    .line 55
    .line 56
    .line 57
    move-result-object p1

    .line 58
    const/16 p2, 0x3c

    .line 59
    .line 60
    invoke-static {p1, p2}, Lcom/dsh/mobile/MqttBridgeModuleKt;->access$connectPacket(Ljava/lang/String;I)[B

    .line 61
    .line 62
    .line 63
    move-result-object p1

    .line 64
    invoke-static {p0, p1}, Lcom/dsh/mobile/Bridge;->access$sendMqtt(Lcom/dsh/mobile/Bridge;[B)V

    .line 65
    .line 66
    .line 67
    return-void
.end method
