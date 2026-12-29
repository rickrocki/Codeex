.class public final Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;
.super Lf93;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/modules/websocket/WebSocketModule;->connect(Ljava/lang/String;Lcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/ReadableMap;D)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $id:I

.field final synthetic this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;


# direct methods
.method public constructor <init>(Lcom/facebook/react/modules/websocket/WebSocketModule;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 2
    .line 3
    iput p2, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onClosed(Ld93;ILjava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 8
    .line 9
    iget v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 10
    .line 11
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$isInspectorNetworkReportingEnabled(Lcom/facebook/react/modules/websocket/WebSocketModule;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {p1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Ljava/lang/String;

    .line 30
    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    invoke-static {p1}, Lcom/facebook/react/modules/network/InspectorNetworkReporter;->reportWebSocketClosed(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 37
    .line 38
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    iget v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 43
    .line 44
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-interface {p1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    iget p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 52
    .line 53
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 54
    .line 55
    .line 56
    move-result-object v0

    .line 57
    new-instance v1, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 58
    .line 59
    invoke-direct {v1, v0}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 60
    .line 61
    .line 62
    const-string v2, "id"

    .line 63
    .line 64
    invoke-virtual {v1, v2, p1}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 65
    .line 66
    .line 67
    const-string p1, "code"

    .line 68
    .line 69
    invoke-virtual {v1, p1, p2}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 70
    .line 71
    .line 72
    const-string p1, "reason"

    .line 73
    .line 74
    invoke-virtual {v1, p1, p3}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    iget-object p0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 78
    .line 79
    const-string p1, "websocketClosed"

    .line 80
    .line 81
    invoke-static {p0, p1, v0}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$sendEvent(Lcom/facebook/react/modules/websocket/WebSocketModule;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 82
    .line 83
    .line 84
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
    check-cast p1, Ltb2;

    .line 8
    .line 9
    invoke-virtual {p1, p2, p3}, Ltb2;->b(ILjava/lang/String;)Z

    .line 10
    .line 11
    .line 12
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
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 8
    .line 9
    iget p3, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 10
    .line 11
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$isInspectorNetworkReportingEnabled(Lcom/facebook/react/modules/websocket/WebSocketModule;)Z

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object p3

    .line 25
    invoke-interface {p1, p3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Ljava/lang/String;

    .line 30
    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    invoke-static {p1}, Lcom/facebook/react/modules/network/InspectorNetworkReporter;->reportWebSocketClosed(Ljava/lang/String;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 37
    .line 38
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    iget p3, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 43
    .line 44
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 45
    .line 46
    .line 47
    move-result-object p3

    .line 48
    invoke-interface {p1, p3}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 49
    .line 50
    .line 51
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 52
    .line 53
    iget p0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 54
    .line 55
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    invoke-static {p1, p0, p2}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$notifyWebSocketFailed(Lcom/facebook/react/modules/websocket/WebSocketModule;ILjava/lang/String;)V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public onMessage(Ld93;Lfm;)V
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
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 8
    .line 9
    iget v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 10
    .line 11
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$isInspectorNetworkReportingEnabled(Lcom/facebook/react/modules/websocket/WebSocketModule;)Z

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-interface {p1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 26
    .line 27
    .line 28
    move-result-object p1

    .line 29
    check-cast p1, Ljava/lang/String;

    .line 30
    .line 31
    if-eqz p1, :cond_0

    .line 32
    .line 33
    invoke-static {p1, p2}, Lcom/facebook/react/modules/network/InspectorNetworkReporter;->reportWebSocketMessageReceived(Ljava/lang/String;Lfm;)V

    .line 34
    .line 35
    .line 36
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 37
    .line 38
    .line 39
    move-result-object p1

    .line 40
    const-string v0, "id"

    .line 41
    .line 42
    iget v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 43
    .line 44
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 45
    .line 46
    .line 47
    const-string v0, "type"

    .line 48
    .line 49
    const-string v1, "binary"

    .line 50
    .line 51
    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    iget-object v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 55
    .line 56
    invoke-static {v0}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getContentHandlers$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 57
    .line 58
    .line 59
    move-result-object v0

    .line 60
    iget v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 61
    .line 62
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 63
    .line 64
    .line 65
    move-result-object v1

    .line 66
    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 67
    .line 68
    .line 69
    move-result-object v0

    .line 70
    check-cast v0, Lcom/facebook/react/modules/websocket/WebSocketModule$ContentHandler;

    .line 71
    .line 72
    if-eqz v0, :cond_1

    .line 73
    .line 74
    invoke-interface {v0, p2, p1}, Lcom/facebook/react/modules/websocket/WebSocketModule$ContentHandler;->onMessage(Lfm;Lcom/facebook/react/bridge/WritableMap;)V

    .line 75
    .line 76
    .line 77
    goto :goto_0

    .line 78
    :cond_1
    invoke-virtual {p2}, Lfm;->a()Ljava/lang/String;

    .line 79
    .line 80
    .line 81
    move-result-object p2

    .line 82
    const-string v0, "data"

    .line 83
    .line 84
    invoke-interface {p1, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 85
    .line 86
    .line 87
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 88
    .line 89
    const-string p2, "websocketMessage"

    .line 90
    .line 91
    invoke-static {p0, p2, p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$sendEvent(Lcom/facebook/react/modules/websocket/WebSocketModule;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method public onMessage(Ld93;Ljava/lang/String;)V
    .locals 2

    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 95
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    iget v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 96
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$isInspectorNetworkReportingEnabled(Lcom/facebook/react/modules/websocket/WebSocketModule;)Z

    move-result v1

    if-eqz v1, :cond_0

    .line 97
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    move-result-object p1

    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v0

    invoke-interface {p1, v0}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p1

    check-cast p1, Ljava/lang/String;

    if-eqz p1, :cond_0

    .line 98
    invoke-static {p1, p2}, Lcom/facebook/react/modules/network/InspectorNetworkReporter;->reportWebSocketMessageReceived(Ljava/lang/String;Ljava/lang/String;)V

    .line 99
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    move-result-object p1

    .line 100
    const-string v0, "id"

    iget v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 101
    const-string v0, "type"

    const-string v1, "text"

    invoke-interface {p1, v0, v1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 102
    iget-object v0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    invoke-static {v0}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getContentHandlers$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    move-result-object v0

    iget v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    move-result-object v1

    invoke-interface {v0, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Lcom/facebook/react/modules/websocket/WebSocketModule$ContentHandler;

    if-eqz v0, :cond_1

    .line 103
    invoke-interface {v0, p2, p1}, Lcom/facebook/react/modules/websocket/WebSocketModule$ContentHandler;->onMessage(Ljava/lang/String;Lcom/facebook/react/bridge/WritableMap;)V

    goto :goto_0

    .line 104
    :cond_1
    const-string v0, "data"

    invoke-interface {p1, v0, p2}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 105
    :goto_0
    iget-object p0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    const-string p2, "websocketMessage"

    invoke-static {p0, p2, p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$sendEvent(Lcom/facebook/react/modules/websocket/WebSocketModule;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public onOpen(Ld93;Lqe2;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object v0, p2, Lqe2;->c0:Lh31;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 10
    .line 11
    invoke-static {v1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getWebSocketConnections$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    iget v2, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 16
    .line 17
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-interface {v1, v2, p1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    iget-object p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 25
    .line 26
    iget v1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 27
    .line 28
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$isInspectorNetworkReportingEnabled(Lcom/facebook/react/modules/websocket/WebSocketModule;)Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    if-eqz v2, :cond_0

    .line 33
    .line 34
    invoke-static {p1}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$getInspectorRequestIds$p(Lcom/facebook/react/modules/websocket/WebSocketModule;)Ljava/util/Map;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    invoke-interface {p1, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    check-cast p1, Ljava/lang/String;

    .line 47
    .line 48
    if-eqz p1, :cond_0

    .line 49
    .line 50
    iget p2, p2, Lqe2;->a0:I

    .line 51
    .line 52
    invoke-static {v0}, Lcom/facebook/react/modules/network/NetworkEventUtil;->okHttpHeadersToMap(Lh31;)Ljava/util/Map;

    .line 53
    .line 54
    .line 55
    move-result-object v1

    .line 56
    invoke-static {p1, p2, v1}, Lcom/facebook/react/modules/network/InspectorNetworkReporter;->reportWebSocketHandshakeResponseReceived(Ljava/lang/String;ILjava/util/Map;)V

    .line 57
    .line 58
    .line 59
    :cond_0
    iget p1, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->$id:I

    .line 60
    .line 61
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 62
    .line 63
    .line 64
    move-result-object p2

    .line 65
    new-instance v1, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 66
    .line 67
    invoke-direct {v1, p2}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 68
    .line 69
    .line 70
    const-string v2, "id"

    .line 71
    .line 72
    invoke-virtual {v1, v2, p1}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 73
    .line 74
    .line 75
    const-string p1, "Sec-WebSocket-Protocol"

    .line 76
    .line 77
    invoke-virtual {v0, p1}, Lh31;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    if-nez p1, :cond_1

    .line 82
    .line 83
    const-string p1, ""

    .line 84
    .line 85
    :cond_1
    const-string v0, "protocol"

    .line 86
    .line 87
    invoke-virtual {v1, v0, p1}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;Ljava/lang/String;)V

    .line 88
    .line 89
    .line 90
    iget-object p0, p0, Lcom/facebook/react/modules/websocket/WebSocketModule$connect$2;->this$0:Lcom/facebook/react/modules/websocket/WebSocketModule;

    .line 91
    .line 92
    const-string p1, "websocketOpen"

    .line 93
    .line 94
    invoke-static {p0, p1, p2}, Lcom/facebook/react/modules/websocket/WebSocketModule;->access$sendEvent(Lcom/facebook/react/modules/websocket/WebSocketModule;Ljava/lang/String;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 95
    .line 96
    .line 97
    return-void
.end method
