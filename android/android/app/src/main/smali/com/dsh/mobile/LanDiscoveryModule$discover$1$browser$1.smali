.class public final Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/net/nsd/NsdManager$DiscoveryListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/dsh/mobile/LanDiscoveryModule;->discover(ILcom/facebook/react/bridge/Promise;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic $own:I

.field final synthetic this$0:Lcom/dsh/mobile/LanDiscoveryModule;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/LanDiscoveryModule;I)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 2
    .line 3
    iput p2, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->$own:I

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public static synthetic a(ILcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->onStartDiscoveryFailed$lambda$0(ILcom/dsh/mobile/LanDiscoveryModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->onServiceFound$lambda$1(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final onServiceFound$lambda$1(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;)V
    .locals 3

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getGeneration$p(Lcom/dsh/mobile/LanDiscoveryModule;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getSeen$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/Set;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-interface {v0}, Ljava/util/Set;->size()I

    .line 12
    .line 13
    .line 14
    move-result v0

    .line 15
    const/16 v1, 0x40

    .line 16
    .line 17
    if-ge v0, v1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getServiceType()Ljava/lang/String;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 24
    .line 25
    .line 26
    const-string v1, "_dsh-mobile._tcp"

    .line 27
    .line 28
    const/4 v2, 0x0

    .line 29
    invoke-static {v0, v1, v2}, Lrq2;->p(Ljava/lang/CharSequence;Ljava/lang/String;Z)Z

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    if-eqz v0, :cond_0

    .line 34
    .line 35
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getSeen$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/Set;

    .line 36
    .line 37
    .line 38
    move-result-object v0

    .line 39
    invoke-virtual {p2}, Landroid/net/nsd/NsdServiceInfo;->getServiceName()Ljava/lang/String;

    .line 40
    .line 41
    .line 42
    move-result-object v1

    .line 43
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-interface {v0, v1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    move-result v0

    .line 50
    if-eqz v0, :cond_0

    .line 51
    .line 52
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getPending$p(Lcom/dsh/mobile/LanDiscoveryModule;)Ljava/util/ArrayDeque;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {v0, p2}, Ljava/util/ArrayDeque;->add(Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    invoke-static {p1, p0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$resolveNext(Lcom/dsh/mobile/LanDiscoveryModule;I)V

    .line 60
    .line 61
    .line 62
    :cond_0
    return-void
.end method

.method private static final onStartDiscoveryFailed$lambda$0(ILcom/dsh/mobile/LanDiscoveryModule;)V
    .locals 1

    .line 1
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getGeneration$p(Lcom/dsh/mobile/LanDiscoveryModule;)I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$finish(Lcom/dsh/mobile/LanDiscoveryModule;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method


# virtual methods
.method public onDiscoveryStarted(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onDiscoveryStopped(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onServiceFound(Landroid/net/nsd/NsdServiceInfo;)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 5
    .line 6
    invoke-static {v0}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getHandler$p(Lcom/dsh/mobile/LanDiscoveryModule;)Landroid/os/Handler;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    iget v1, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->$own:I

    .line 11
    .line 12
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 13
    .line 14
    new-instance v2, Lfk1;

    .line 15
    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-direct {v2, v1, p0, p1, v3}, Lfk1;-><init>(ILcom/dsh/mobile/LanDiscoveryModule;Landroid/net/nsd/NsdServiceInfo;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onServiceLost(Landroid/net/nsd/NsdServiceInfo;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public onStartDiscoveryFailed(Ljava/lang/String;I)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 5
    .line 6
    invoke-static {p1}, Lcom/dsh/mobile/LanDiscoveryModule;->access$getHandler$p(Lcom/dsh/mobile/LanDiscoveryModule;)Landroid/os/Handler;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget p2, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->$own:I

    .line 11
    .line 12
    iget-object p0, p0, Lcom/dsh/mobile/LanDiscoveryModule$discover$1$browser$1;->this$0:Lcom/dsh/mobile/LanDiscoveryModule;

    .line 13
    .line 14
    new-instance v0, Lgk1;

    .line 15
    .line 16
    const/4 v1, 0x0

    .line 17
    invoke-direct {v0, p2, p0, v1}, Lgk1;-><init>(ILcom/dsh/mobile/LanDiscoveryModule;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p1, v0}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public onStopDiscoveryFailed(Ljava/lang/String;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method
