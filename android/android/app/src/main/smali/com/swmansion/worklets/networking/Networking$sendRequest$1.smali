.class public final Lcom/swmansion/worklets/networking/Networking$sendRequest$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lzm;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/worklets/networking/Networking;->sendRequest(DLjava/lang/String;Ljava/lang/String;[Ljava/lang/String;[Ljava/lang/String;[BDZLcom/swmansion/worklets/networking/NetworkRequestListener;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

.field final synthetic $requestId:J

.field final synthetic this$0:Lcom/swmansion/worklets/networking/Networking;


# direct methods
.method public constructor <init>(Lcom/swmansion/worklets/networking/Networking;JLcom/swmansion/worklets/networking/NetworkRequestListener;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 2
    .line 3
    iput-wide p2, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 4
    .line 5
    iput-object p4, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public onFailure(Lvm;Ljava/io/IOException;)V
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
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 8
    .line 9
    iget-wide v1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 10
    .line 11
    invoke-static {v0, v1, v2, p1, p2}, Lcom/swmansion/worklets/networking/Networking;->access$errorCode(Lcom/swmansion/worklets/networking/Networking;JLvm;Ljava/io/IOException;)I

    .line 12
    .line 13
    .line 14
    move-result p1

    .line 15
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 16
    .line 17
    iget-wide v1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 18
    .line 19
    invoke-static {v0, v1, v2}, Lcom/swmansion/worklets/networking/Networking;->access$cleanup(Lcom/swmansion/worklets/networking/Networking;J)V

    .line 20
    .line 21
    .line 22
    iget-object p0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 23
    .line 24
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-nez v0, :cond_0

    .line 29
    .line 30
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 31
    .line 32
    .line 33
    move-result-object p2

    .line 34
    invoke-virtual {p2}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 35
    .line 36
    .line 37
    move-result-object v0

    .line 38
    :cond_0
    invoke-virtual {p0, p1, v0}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onError(ILjava/lang/String;)V

    .line 39
    .line 40
    .line 41
    return-void
.end method

.method public onResponse(Lvm;Lqe2;)V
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
    :try_start_0
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 8
    .line 9
    iget-object v1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_2

    .line 10
    .line 11
    :try_start_1
    invoke-static {v0, p2, v1}, Lcom/swmansion/worklets/networking/Networking;->access$handleResponse(Lcom/swmansion/worklets/networking/Networking;Lqe2;Lcom/swmansion/worklets/networking/NetworkRequestListener;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 12
    .line 13
    .line 14
    :try_start_2
    invoke-interface {p2}, Ljava/io/Closeable;->close()V
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_2

    .line 15
    .line 16
    .line 17
    goto :goto_1

    .line 18
    :catchall_0
    move-exception v0

    .line 19
    :try_start_3
    throw v0
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 20
    :catchall_1
    move-exception v1

    .line 21
    :try_start_4
    invoke-static {p2, v0}, Lfy3;->a(Ljava/io/Closeable;Ljava/lang/Throwable;)V

    .line 22
    .line 23
    .line 24
    throw v1
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_2

    .line 25
    :catchall_2
    move-exception p2

    .line 26
    :try_start_5
    iget-object v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$listener:Lcom/swmansion/worklets/networking/NetworkRequestListener;

    .line 27
    .line 28
    instance-of v1, p2, Ljava/io/IOException;

    .line 29
    .line 30
    if-eqz v1, :cond_0

    .line 31
    .line 32
    iget-object v1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 33
    .line 34
    iget-wide v2, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 35
    .line 36
    move-object v4, p2

    .line 37
    check-cast v4, Ljava/io/IOException;

    .line 38
    .line 39
    invoke-static {v1, v2, v3, p1, v4}, Lcom/swmansion/worklets/networking/Networking;->access$errorCode(Lcom/swmansion/worklets/networking/Networking;JLvm;Ljava/io/IOException;)I

    .line 40
    .line 41
    .line 42
    move-result p1

    .line 43
    goto :goto_0

    .line 44
    :cond_0
    const/4 p1, 0x0

    .line 45
    :goto_0
    invoke-virtual {p2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v1

    .line 49
    if-nez v1, :cond_1

    .line 50
    .line 51
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    move-result-object p2

    .line 55
    invoke-virtual {p2}, Ljava/lang/Class;->getSimpleName()Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v1

    .line 59
    :cond_1
    invoke-virtual {v0, p1, v1}, Lcom/swmansion/worklets/networking/NetworkRequestListener;->onError(ILjava/lang/String;)V
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_3

    .line 60
    .line 61
    .line 62
    :goto_1
    iget-object p1, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 63
    .line 64
    iget-wide v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 65
    .line 66
    invoke-static {p1, v0, v1}, Lcom/swmansion/worklets/networking/Networking;->access$cleanup(Lcom/swmansion/worklets/networking/Networking;J)V

    .line 67
    .line 68
    .line 69
    return-void

    .line 70
    :catchall_3
    move-exception p1

    .line 71
    iget-object p2, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->this$0:Lcom/swmansion/worklets/networking/Networking;

    .line 72
    .line 73
    iget-wide v0, p0, Lcom/swmansion/worklets/networking/Networking$sendRequest$1;->$requestId:J

    .line 74
    .line 75
    invoke-static {p2, v0, v1}, Lcom/swmansion/worklets/networking/Networking;->access$cleanup(Lcom/swmansion/worklets/networking/Networking;J)V

    .line 76
    .line 77
    .line 78
    throw p1
.end method
