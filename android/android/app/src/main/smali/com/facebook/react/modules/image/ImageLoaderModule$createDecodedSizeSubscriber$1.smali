.class public final Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;
.super Lgh;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/modules/image/ImageLoaderModule;->createDecodedSizeSubscriber(Lcom/facebook/react/bridge/Promise;)Loa0;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lgh;"
    }
.end annotation


# instance fields
.field final synthetic $promise:Lcom/facebook/react/bridge/Promise;


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/Promise;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onFailureImpl(Lp90;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 5
    .line 6
    check-cast p1, Lo;

    .line 7
    .line 8
    invoke-virtual {p1}, Lo;->c()Ljava/lang/Throwable;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    const-string v0, "E_GET_SIZE_FAILURE"

    .line 13
    .line 14
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public onNewResultImpl(Lp90;)V
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lp90;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-object v0, p1

    .line 5
    check-cast v0, Lo;

    .line 6
    .line 7
    invoke-virtual {v0}, Lo;->f()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    invoke-interface {p1}, Lp90;->getResult()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    check-cast p1, Lx10;

    .line 19
    .line 20
    const-string v0, "Failed to get the size of the image"

    .line 21
    .line 22
    const-string v1, "E_GET_SIZE_FAILURE"

    .line 23
    .line 24
    if-nez p1, :cond_1

    .line 25
    .line 26
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 27
    .line 28
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V

    .line 29
    .line 30
    .line 31
    return-void

    .line 32
    :cond_1
    :try_start_0
    invoke-virtual {p1}, Lx10;->o()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v2

    .line 36
    check-cast v2, Lu10;

    .line 37
    .line 38
    invoke-interface {v2}, Lu10;->b()I

    .line 39
    .line 40
    .line 41
    move-result v3

    .line 42
    invoke-interface {v2}, Lu10;->a()I

    .line 43
    .line 44
    .line 45
    move-result v2

    .line 46
    if-ltz v3, :cond_2

    .line 47
    .line 48
    if-ltz v2, :cond_2

    .line 49
    .line 50
    iget-object v0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 51
    .line 52
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    new-instance v5, Lcom/facebook/react/bridge/ReadableMapBuilder;

    .line 57
    .line 58
    invoke-direct {v5, v4}, Lcom/facebook/react/bridge/ReadableMapBuilder;-><init>(Lcom/facebook/react/bridge/WritableMap;)V

    .line 59
    .line 60
    .line 61
    const-string v6, "width"

    .line 62
    .line 63
    invoke-virtual {v5, v6, v3}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 64
    .line 65
    .line 66
    const-string v3, "height"

    .line 67
    .line 68
    invoke-virtual {v5, v3, v2}, Lcom/facebook/react/bridge/ReadableMapBuilder;->put(Ljava/lang/String;I)V

    .line 69
    .line 70
    .line 71
    invoke-interface {v0, v4}, Lcom/facebook/react/bridge/Promise;->resolve(Ljava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_2
    iget-object v2, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 76
    .line 77
    invoke-interface {v2, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 78
    .line 79
    .line 80
    goto :goto_0

    .line 81
    :catch_0
    move-exception v0

    .line 82
    :try_start_1
    iget-object p0, p0, Lcom/facebook/react/modules/image/ImageLoaderModule$createDecodedSizeSubscriber$1;->$promise:Lcom/facebook/react/bridge/Promise;

    .line 83
    .line 84
    invoke-interface {p0, v1, v0}, Lcom/facebook/react/bridge/Promise;->reject(Ljava/lang/String;Ljava/lang/Throwable;)V
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 85
    .line 86
    .line 87
    :goto_0
    invoke-virtual {p1}, Lx10;->close()V

    .line 88
    .line 89
    .line 90
    return-void

    .line 91
    :catchall_0
    move-exception p0

    .line 92
    invoke-virtual {p1}, Lx10;->close()V

    .line 93
    .line 94
    .line 95
    throw p0
.end method
