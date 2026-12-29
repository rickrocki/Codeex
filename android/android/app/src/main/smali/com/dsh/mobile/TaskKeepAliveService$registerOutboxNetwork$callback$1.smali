.class public final Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;
.super Landroid/net/ConnectivityManager$NetworkCallback;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/TaskKeepAliveService;->registerOutboxNetwork()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $manager:Landroid/net/ConnectivityManager;

.field final synthetic this$0:Lcom/dsh/mobile/TaskKeepAliveService;


# direct methods
.method public constructor <init>(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->$manager:Landroid/net/ConnectivityManager;

    .line 2
    .line 3
    iput-object p2, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 4
    .line 5
    invoke-direct {p0}, Landroid/net/ConnectivityManager$NetworkCallback;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public onAvailable(Landroid/net/Network;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->$manager:Landroid/net/ConnectivityManager;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 7
    .line 8
    invoke-static {p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public onCapabilitiesChanged(Landroid/net/Network;Landroid/net/NetworkCapabilities;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->$manager:Landroid/net/ConnectivityManager;

    .line 8
    .line 9
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 10
    .line 11
    invoke-static {p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public onLost(Landroid/net/Network;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->$manager:Landroid/net/ConnectivityManager;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/dsh/mobile/TaskKeepAliveService$registerOutboxNetwork$callback$1;->this$0:Lcom/dsh/mobile/TaskKeepAliveService;

    .line 7
    .line 8
    invoke-static {p1, p0}, Lcom/dsh/mobile/TaskKeepAliveService;->access$registerOutboxNetwork$changed(Landroid/net/ConnectivityManager;Lcom/dsh/mobile/TaskKeepAliveService;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method
