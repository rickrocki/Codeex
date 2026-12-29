.class public final Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ltf1;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/facebook/react/modules/network/NetworkingModule;->sendRequestInternalReal(Ljava/lang/String;Ljava/lang/String;ILcom/facebook/react/bridge/ReadableArray;Lcom/facebook/react/bridge/ReadableMap;Ljava/lang/String;ZIZLjava/lang/String;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $reactApplicationContext$inlined:Lcom/facebook/react/bridge/ReactApplicationContext;

.field final synthetic $requestId$inlined:I

.field final synthetic $responseType$inlined:Ljava/lang/String;


# direct methods
.method public constructor <init>(Ljava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$responseType$inlined:Ljava/lang/String;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$reactApplicationContext$inlined:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    iput p3, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$requestId$inlined:I

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final intercept(Lsf1;)Lqe2;
    .locals 5

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    check-cast p1, Lob2;

    .line 5
    .line 6
    iget-object v0, p1, Lob2;->f:Lgd2;

    .line 7
    .line 8
    invoke-virtual {p1, v0}, Lob2;->b(Lgd2;)Lqe2;

    .line 9
    .line 10
    .line 11
    move-result-object p1

    .line 12
    iget-object v0, p1, Lqe2;->d0:Lte2;

    .line 13
    .line 14
    if-eqz v0, :cond_0

    .line 15
    .line 16
    new-instance v1, Lcom/facebook/react/modules/network/ProgressResponseBody;

    .line 17
    .line 18
    new-instance v2, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$1$responseBody$1;

    .line 19
    .line 20
    iget-object v3, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$responseType$inlined:Ljava/lang/String;

    .line 21
    .line 22
    iget-object v4, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$reactApplicationContext$inlined:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 23
    .line 24
    iget p0, p0, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$$inlined$-addNetworkInterceptor$1;->$requestId$inlined:I

    .line 25
    .line 26
    invoke-direct {v2, v3, v4, p0}, Lcom/facebook/react/modules/network/NetworkingModule$sendRequestInternalReal$1$responseBody$1;-><init>(Ljava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;I)V

    .line 27
    .line 28
    .line 29
    invoke-direct {v1, v0, v2}, Lcom/facebook/react/modules/network/ProgressResponseBody;-><init>(Lte2;Lcom/facebook/react/modules/network/ProgressListener;)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p1}, Lqe2;->h()Lpe2;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    iput-object v1, p0, Lpe2;->g:Lte2;

    .line 37
    .line 38
    invoke-virtual {p0}, Lpe2;->a()Lqe2;

    .line 39
    .line 40
    .line 41
    move-result-object p0

    .line 42
    return-object p0

    .line 43
    :cond_0
    const-string p0, "Required value was null."

    .line 44
    .line 45
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 46
    .line 47
    .line 48
    const/4 p0, 0x0

    .line 49
    return-object p0
.end method
