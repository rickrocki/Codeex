.class public final Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;
.super Lf93;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/AudioRecorderModule;->openSocket(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $generation:I

.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;

.field final synthetic $settled:Ljava/util/concurrent/atomic/AtomicBoolean;

.field final synthetic this$0:Lcom/dsh/mobile/AudioRecorderModule;


# direct methods
.method public constructor <init>(ILcom/dsh/mobile/AudioRecorderModule;Ljava/util/concurrent/atomic/AtomicBoolean;Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 4
    .line 5
    iput-object p3, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 6
    .line 7
    iput-object p4, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 8
    .line 9
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public onClosed(Ld93;ILjava/lang/String;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 10
    .line 11
    invoke-static {v1}, Lcom/dsh/mobile/AudioRecorderModule;->access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 19
    .line 20
    invoke-static {v0, p1}, Lcom/dsh/mobile/AudioRecorderModule;->access$forgetSocket(Lcom/dsh/mobile/AudioRecorderModule;Ld93;)V

    .line 21
    .line 22
    .line 23
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 24
    .line 25
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    const-string v0, "code"

    .line 30
    .line 31
    invoke-interface {p1, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 32
    .line 33
    .line 34
    const-string p2, "reason"

    .line 35
    .line 36
    invoke-interface {p1, p2, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    const-string p2, "dsh.voice.socketClose"

    .line 40
    .line 41
    invoke-static {p0, p2, p1}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 42
    .line 43
    .line 44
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
    const/4 p0, 0x0

    .line 8
    check-cast p1, Ltb2;

    .line 9
    .line 10
    const/16 p2, 0x3e8

    .line 11
    .line 12
    invoke-virtual {p1, p2, p0}, Ltb2;->b(ILjava/lang/String;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public onFailure(Ld93;Ljava/lang/Throwable;Lqe2;)V
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    .line 8
    .line 9
    iget-object v1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 10
    .line 11
    invoke-static {v1}, Lcom/dsh/mobile/AudioRecorderModule;->access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-ne v0, v1, :cond_3

    .line 16
    .line 17
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 18
    .line 19
    invoke-static {v0, p1}, Lcom/dsh/mobile/AudioRecorderModule;->access$forgetSocket(Lcom/dsh/mobile/AudioRecorderModule;Ld93;)V

    .line 20
    .line 21
    .line 22
    iget-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 23
    .line 24
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    const-string v1, "code"

    .line 29
    .line 30
    const-string v2, "voice_socket_failed"

    .line 31
    .line 32
    invoke-interface {v0, v1, v2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 36
    .line 37
    .line 38
    move-result-object v3

    .line 39
    if-nez v3, :cond_0

    .line 40
    .line 41
    invoke-virtual {p2}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 42
    .line 43
    .line 44
    move-result-object v3

    .line 45
    :cond_0
    const-string v4, "message"

    .line 46
    .line 47
    invoke-interface {v0, v4, v3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 48
    .line 49
    .line 50
    const-string v3, "dsh.voice.error"

    .line 51
    .line 52
    invoke-static {p1, v3, v0}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 53
    .line 54
    .line 55
    iget-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 56
    .line 57
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    if-eqz p3, :cond_1

    .line 62
    .line 63
    iget p3, p3, Lqe2;->a0:I

    .line 64
    .line 65
    goto :goto_0

    .line 66
    :cond_1
    const/4 p3, -0x1

    .line 67
    :goto_0
    invoke-interface {v0, v1, p3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object p3

    .line 74
    if-nez p3, :cond_2

    .line 75
    .line 76
    invoke-virtual {p2}, Ljava/lang/Throwable;->toString()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p3

    .line 80
    :cond_2
    const-string v1, "reason"

    .line 81
    .line 82
    invoke-interface {v0, v1, p3}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 83
    .line 84
    .line 85
    const-string p3, "dsh.voice.socketClose"

    .line 86
    .line 87
    invoke-static {p1, p3, v0}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 88
    .line 89
    .line 90
    iget-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 91
    .line 92
    const/4 p3, 0x0

    .line 93
    const/4 v0, 0x1

    .line 94
    invoke-virtual {p1, p3, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 95
    .line 96
    .line 97
    move-result p1

    .line 98
    if-eqz p1, :cond_3

    .line 99
    .line 100
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 101
    .line 102
    invoke-interface {p0, v2, p2}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 103
    .line 104
    .line 105
    :cond_3
    return-void
.end method

.method public onMessage(Ld93;Lfm;)V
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
    iget p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    .line 8
    .line 9
    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 10
    .line 11
    invoke-static {v0}, Lcom/dsh/mobile/AudioRecorderModule;->access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eq p1, v0, :cond_0

    .line 16
    .line 17
    return-void

    .line 18
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 19
    .line 20
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    invoke-virtual {p2}, Lfm;->j()[B

    .line 25
    .line 26
    .line 27
    move-result-object p2

    .line 28
    const/4 v0, 0x2

    .line 29
    invoke-static {p2, v0}, Landroid/util/Base64;->encodeToString([BI)Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object p2

    .line 33
    const-string v0, "data"

    .line 34
    .line 35
    invoke-interface {p1, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 36
    .line 37
    .line 38
    const-string p2, "dsh.voice.socketMessage"

    .line 39
    .line 40
    invoke-static {p0, p2, p1}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public onMessage(Ld93;Ljava/lang/String;)V
    .locals 1

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    iget p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    iget-object v0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    invoke-static {v0}, Lcom/dsh/mobile/AudioRecorderModule;->access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I

    move-result v0

    if-eq p1, v0, :cond_0

    return-void

    .line 45
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    .line 46
    const-string v0, "text"

    invoke-interface {p1, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 47
    const-string p2, "dsh.voice.socketMessage"

    invoke-static {p0, p2, p1}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    return-void
.end method

.method public onOpen(Ld93;Lqe2;)V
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
    iget p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$generation:I

    .line 8
    .line 9
    iget-object p2, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 10
    .line 11
    invoke-static {p2}, Lcom/dsh/mobile/AudioRecorderModule;->access$getSocketGeneration$p(Lcom/dsh/mobile/AudioRecorderModule;)I

    .line 12
    .line 13
    .line 14
    move-result p2

    .line 15
    if-ne p1, p2, :cond_0

    .line 16
    .line 17
    iget-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$settled:Ljava/util/concurrent/atomic/AtomicBoolean;

    .line 18
    .line 19
    const/4 p2, 0x0

    .line 20
    const/4 v0, 0x1

    .line 21
    invoke-virtual {p1, p2, v0}, Ljava/util/concurrent/atomic/AtomicBoolean;->compareAndSet(ZZ)Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-eqz p1, :cond_0

    .line 26
    .line 27
    iget-object p1, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->this$0:Lcom/dsh/mobile/AudioRecorderModule;

    .line 28
    .line 29
    const-string p2, "dsh.voice.socketOpen"

    .line 30
    .line 31
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-static {p1, p2, v0}, Lcom/dsh/mobile/AudioRecorderModule;->access$emitVoice(Lcom/dsh/mobile/AudioRecorderModule;Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lcom/dsh/mobile/AudioRecorderModule$openSocket$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 39
    .line 40
    const/4 p1, 0x0

    .line 41
    invoke-interface {p0, p1}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 42
    .line 43
    .line 44
    :cond_0
    return-void
.end method
